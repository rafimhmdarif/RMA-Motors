"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/session";
import {
  MAX_PHOTOS,
  deletePhotoFile,
  preparePhotos,
  savePhoto,
} from "@/lib/uploads";

type FormState = { error?: string };

const TRANSMISSIONS = ["Manual", "Automatic"];
const FUELS = ["Bensin", "Diesel", "Hybrid", "Listrik"];

function parseCarFields(fd: FormData) {
  const str = (key: string) => String(fd.get(key) ?? "").trim();
  const title = str("title");
  const brand = str("brand");
  const model = str("model");
  const city = str("city");
  const description = str("description");
  const transmission = str("transmission");
  const fuel = str("fuel");
  const year = Number(str("year"));
  const price = Number(str("price"));
  const mileage = Number(str("mileage"));
  const maxYear = new Date().getFullYear() + 1;

  if (title.length < 5) return { error: "Judul minimal 5 karakter." };
  if (!brand || !model) return { error: "Merek dan model wajib diisi." };
  if (!Number.isInteger(year) || year < 1980 || year > maxYear) {
    return { error: `Tahun harus antara 1980 dan ${maxYear}.` };
  }
  if (!Number.isInteger(price) || price < 1_000_000 || price > 2_000_000_000) {
    return { error: "Harga harus antara Rp 1.000.000 dan Rp 2.000.000.000." };
  }
  if (!Number.isInteger(mileage) || mileage < 0 || mileage > 1_000_000) {
    return { error: "Kilometer tidak valid." };
  }
  if (!TRANSMISSIONS.includes(transmission)) return { error: "Pilih transmisi." };
  if (!FUELS.includes(fuel)) return { error: "Pilih bahan bakar." };
  if (!city) return { error: "Kota wajib diisi." };
  if (description.length < 10) return { error: "Deskripsi minimal 10 karakter." };

  return {
    data: { title, brand, model, year, price, mileage, transmission, fuel, city, description },
  };
}

export async function createCarAction(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const parsed = parseCarFields(formData);
  if (!parsed.data) return { error: parsed.error };

  const prepared = await preparePhotos(formData.getAll("photos"));
  if (prepared.error) return { error: prepared.error };
  if (prepared.photos.length > MAX_PHOTOS) {
    return { error: `Maksimal ${MAX_PHOTOS} foto.` };
  }

  const urls: string[] = [];
  for (const photo of prepared.photos) urls.push(await savePhoto(photo));

  const car = await prisma.car.create({
    data: {
      ...parsed.data,
      sellerId: user.id, // penjual selalu dari sesi login, bukan dari form
      images: { create: urls.map((url) => ({ url })) },
    },
  });

  redirect(`/cars/${car.id}`);
}

export async function updateCarAction(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const carId = Number(formData.get("carId"));
  if (!Number.isInteger(carId)) return { error: "Iklan tidak valid." };

  const car = await prisma.car.findUnique({
    where: { id: carId },
    include: { images: true },
  });
  if (!car || car.sellerId !== user.id) return { error: "Iklan tidak ditemukan." };

  const parsed = parseCarFields(formData);
  if (!parsed.data) return { error: parsed.error };

  // Hanya foto milik iklan ini yang boleh dihapus.
  const requested = formData.getAll("removeImage").map(Number);
  const removing = car.images.filter((img) => requested.includes(img.id));

  const prepared = await preparePhotos(formData.getAll("photos"));
  if (prepared.error) return { error: prepared.error };

  const total = car.images.length - removing.length + prepared.photos.length;
  if (total > MAX_PHOTOS) return { error: `Maksimal ${MAX_PHOTOS} foto per iklan.` };

  const urls: string[] = [];
  for (const photo of prepared.photos) urls.push(await savePhoto(photo));

  await prisma.car.update({
    where: { id: car.id },
    data: {
      ...parsed.data,
      images: {
        deleteMany: { id: { in: removing.map((img) => img.id) } },
        create: urls.map((url) => ({ url })),
      },
    },
  });
  for (const img of removing) await deletePhotoFile(img.url);

  redirect(`/cars/${car.id}`);
}

export async function deleteCarAction(formData: FormData) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const carId = Number(formData.get("carId"));
  if (!Number.isInteger(carId)) return;

  const car = await prisma.car.findUnique({
    where: { id: carId },
    include: { images: true, _count: { select: { orders: true } } },
  });
  // Iklan yang sudah punya pesanan tidak boleh dihapus (riwayat order).
  if (!car || car.sellerId !== user.id || car._count.orders > 0) return;

  await prisma.car.delete({ where: { id: car.id } });
  for (const img of car.images) await deletePhotoFile(img.url);

  revalidatePath("/sell");
  redirect("/sell");
}

export async function markSoldAction(formData: FormData) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const carId = Number(formData.get("carId"));
  if (!Number.isInteger(carId)) return;

  await prisma.car.updateMany({
    where: { id: carId, sellerId: user.id, status: "AVAILABLE" },
    data: { status: "SOLD" },
  });

  revalidatePath("/sell");
  redirect("/sell");
}
