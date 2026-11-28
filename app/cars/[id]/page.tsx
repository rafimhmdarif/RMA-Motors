import Link from "next/link";
import { notFound } from "next/navigation";
import { toggleFavoriteAction } from "@/app/actions/favorite";
import CarGallery from "@/components/CarGallery";
import { formatKm, formatRupiah } from "@/lib/format";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/session";

export default async function CarDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const carId = Number(id);
  if (!Number.isInteger(carId)) notFound();

  const car = await prisma.car.findUnique({
    where: { id: carId },
    include: { images: true, seller: { select: { name: true } } },
  });
  if (!car) notFound();

  const user = await getCurrentUser();
  const isFavorite = user
    ? Boolean(
        await prisma.favorite.findUnique({
          where: { userId_carId: { userId: user.id, carId: car.id } },
        }),
      )
    : false;

  const specs = [
    ["Merek", car.brand],
    ["Model", car.model],
    ["Tahun", String(car.year)],
    ["Kilometer", formatKm(car.mileage)],
    ["Transmisi", car.transmission],
    ["Bahan bakar", car.fuel],
    ["Lokasi", car.city],
  ];

  return (
    <div>
      <Link href="/cars" className="text-sm text-blue-700 hover:underline">
        ← Kembali ke daftar mobil
      </Link>

      <div className="mt-4 grid gap-8 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <CarGallery
            images={car.images.map((img) => ({ id: img.id, url: img.url }))}
            title={car.title}
          />

          <h2 className="mt-8 text-lg font-semibold">Deskripsi</h2>
          <p className="mt-2 whitespace-pre-line text-slate-700">{car.description}</p>
        </div>

        <aside className="lg:col-span-2">
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h1 className="text-xl font-bold">{car.title}</h1>
            <p className="mt-3 text-3xl font-bold text-blue-700">{formatRupiah(car.price)}</p>

            <dl className="mt-6 divide-y divide-slate-100 text-sm">
              {specs.map(([label, value]) => (
                <div key={label} className="flex justify-between py-2">
                  <dt className="text-slate-500">{label}</dt>
                  <dd className="font-medium">{value}</dd>
                </div>
              ))}
            </dl>

            <p className="mt-4 text-sm text-slate-500">Penjual: {car.seller.name}</p>

            {user ? (
              <form action={toggleFavoriteAction} className="mt-6">
                <input type="hidden" name="carId" value={car.id} />
                <button
                  type="submit"
                  className="w-full rounded-lg border border-slate-300 px-4 py-2 font-medium hover:bg-slate-50"
                >
                  {isFavorite ? "♥ Hapus dari Favorit" : "♡ Simpan ke Favorit"}
                </button>
              </form>
            ) : (
              <Link
                href="/login"
                className="mt-6 block rounded-lg border border-slate-300 px-4 py-2 text-center font-medium hover:bg-slate-50"
              >
                ♡ Masuk untuk simpan ke Favorit
              </Link>
            )}

            {car.status === "AVAILABLE" ? (
              <Link
                href={`/checkout/${car.id}`}
                className="mt-3 block rounded-lg bg-blue-700 px-4 py-3 text-center font-medium text-white hover:bg-blue-800"
              >
                Beli Sekarang
              </Link>
            ) : (
              <p className="mt-3 rounded-lg bg-slate-100 px-4 py-3 text-center font-medium text-slate-500">
                Mobil tidak tersedia
              </p>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
