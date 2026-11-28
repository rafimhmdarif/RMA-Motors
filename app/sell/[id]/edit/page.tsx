import { notFound, redirect } from "next/navigation";
import CarForm from "@/components/CarForm";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/session";

export default async function EditCarPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const carId = Number(id);
  if (!Number.isInteger(carId)) notFound();

  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const car = await prisma.car.findUnique({
    where: { id: carId },
    include: { images: true },
  });
  // Iklan milik orang lain diperlakukan seperti tidak ada.
  if (!car || car.sellerId !== user.id) notFound();

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="text-2xl font-bold">Edit Iklan</h1>
      <div className="mt-6 rounded-xl border border-slate-200 bg-white p-6">
        <CarForm
          mode="edit"
          car={{
            id: car.id,
            title: car.title,
            brand: car.brand,
            model: car.model,
            year: car.year,
            price: car.price,
            mileage: car.mileage,
            transmission: car.transmission,
            fuel: car.fuel,
            city: car.city,
            description: car.description,
          }}
          images={car.images.map((img) => ({ id: img.id, url: img.url }))}
        />
      </div>
    </div>
  );
}
