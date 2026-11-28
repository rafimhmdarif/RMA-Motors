"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/session";

export async function toggleFavoriteAction(formData: FormData) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const carId = Number(formData.get("carId"));
  if (!Number.isInteger(carId)) return;

  const car = await prisma.car.findUnique({ where: { id: carId }, select: { id: true } });
  if (!car) return;

  const key = { userId_carId: { userId: user.id, carId } };
  const existing = await prisma.favorite.findUnique({ where: key });

  if (existing) {
    await prisma.favorite.delete({ where: key });
  } else {
    try {
      await prisma.favorite.create({ data: { userId: user.id, carId } });
    } catch {
      // klik ganda: favorit sudah dibuat oleh permintaan pertama, abaikan
    }
  }

  revalidatePath(`/cars/${carId}`);
  revalidatePath("/favorites");
}
