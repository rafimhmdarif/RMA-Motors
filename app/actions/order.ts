"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/session";
import { PAYMENT_METHODS } from "@/lib/orderStatus";

type FormState = { error?: string };

export async function createOrderAction(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const carId = Number(formData.get("carId"));
  const buyerName = String(formData.get("buyerName") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const address = String(formData.get("address") ?? "").trim();
  const paymentMethod = String(formData.get("paymentMethod") ?? "");

  if (!Number.isInteger(carId)) return { error: "Mobil tidak valid." };
  if (buyerName.length < 2) return { error: "Nama pembeli minimal 2 karakter." };
  if (!/^[0-9+\-\s]{8,16}$/.test(phone)) return { error: "No. HP tidak valid." };
  if (address.length < 10) return { error: "Alamat minimal 10 karakter." };
  if (!PAYMENT_METHODS.includes(paymentMethod)) return { error: "Pilih metode pembayaran." };

  const car = await prisma.car.findUnique({ where: { id: carId } });
  if (!car) return { error: "Mobil tidak ditemukan." };
  if (car.sellerId === user.id) return { error: "Kamu tidak bisa membeli mobil milikmu sendiri." };

  let orderId: number;
  try {
    orderId = await prisma.$transaction(async (tx) => {
      // Kunci mobil hanya jika masih tersedia, supaya tidak dibeli dua orang.
      const locked = await tx.car.updateMany({
        where: { id: carId, status: "AVAILABLE" },
        data: { status: "RESERVED" },
      });
      if (locked.count === 0) throw new Error("UNAVAILABLE");

      const order = await tx.order.create({
        data: {
          buyerId: user.id,
          carId,
          buyerName,
          phone,
          address,
          paymentMethod,
          totalPrice: car.price, // harga selalu diambil dari database
        },
      });
      return order.id;
    });
  } catch {
    return { error: "Maaf, mobil ini sudah tidak tersedia." };
  }

  redirect(`/orders/${orderId}`);
}

async function loadOwnPendingOrder(formData: FormData) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const orderId = Number(formData.get("orderId"));
  if (!Number.isInteger(orderId)) return null;

  const order = await prisma.order.findUnique({ where: { id: orderId } });
  if (!order || order.buyerId !== user.id || order.status !== "PENDING_PAYMENT") {
    return null;
  }
  return order;
}

// Simulasi pembayaran: tidak ada uang sungguhan, hanya mengubah status.
export async function payOrderAction(formData: FormData) {
  const order = await loadOwnPendingOrder(formData);
  if (!order) return;

  await prisma.$transaction([
    prisma.order.update({ where: { id: order.id }, data: { status: "PAID" } }),
    prisma.car.update({ where: { id: order.carId }, data: { status: "SOLD" } }),
  ]);
  revalidatePath(`/orders/${order.id}`);
  redirect(`/orders/${order.id}`);
}

export async function cancelOrderAction(formData: FormData) {
  const order = await loadOwnPendingOrder(formData);
  if (!order) return;

  await prisma.$transaction([
    prisma.order.update({ where: { id: order.id }, data: { status: "CANCELLED" } }),
    prisma.car.update({ where: { id: order.carId }, data: { status: "AVAILABLE" } }),
  ]);
  revalidatePath(`/orders/${order.id}`);
  redirect(`/orders/${order.id}`);
}
