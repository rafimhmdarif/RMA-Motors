import Link from "next/link";
import { redirect } from "next/navigation";
import { deleteCarAction, markSoldAction } from "@/app/actions/car";
import { formatRupiah } from "@/lib/format";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/session";

const CAR_STATUS: Record<string, { label: string; className: string }> = {
  AVAILABLE: { label: "Tersedia", className: "bg-green-100 text-green-800" },
  RESERVED: { label: "Dipesan", className: "bg-amber-100 text-amber-800" },
  SOLD: { label: "Terjual", className: "bg-slate-200 text-slate-600" },
};

export default async function MyCarsPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const cars = await prisma.car.findMany({
    where: { sellerId: user.id },
    orderBy: { createdAt: "desc" },
    include: { _count: { select: { orders: true } } },
  });

  return (
    <div className="mx-auto max-w-3xl">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Iklan Saya</h1>
        <Link
          href="/sell/new"
          className="rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800"
        >
          + Pasang Iklan
        </Link>
      </div>

      {cars.length === 0 ? (
        <p className="mt-6 text-slate-500">Kamu belum punya iklan.</p>
      ) : (
        <ul className="mt-6 space-y-3">
          {cars.map((car) => {
            const status = CAR_STATUS[car.status] ?? CAR_STATUS.SOLD;
            return (
              <li key={car.id} className="rounded-xl border border-slate-200 bg-white p-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <Link href={`/cars/${car.id}`} className="font-semibold hover:text-blue-700">
                      {car.title}
                    </Link>
                    <p className="font-bold text-blue-700">{formatRupiah(car.price)}</p>
                  </div>
                  <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${status.className}`}>
                    {status.label}
                  </span>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
                  <Link href={`/sell/${car.id}/edit`} className="rounded-lg border border-slate-300 px-3 py-1.5 hover:bg-slate-50">
                    Edit
                  </Link>
                  {car.status === "AVAILABLE" && (
                    <form action={markSoldAction}>
                      <input type="hidden" name="carId" value={car.id} />
                      <button type="submit" className="rounded-lg border border-slate-300 px-3 py-1.5 hover:bg-slate-50">
                        Tandai Terjual
                      </button>
                    </form>
                  )}
                  {car._count.orders === 0 ? (
                    <form action={deleteCarAction}>
                      <input type="hidden" name="carId" value={car.id} />
                      <button type="submit" className="rounded-lg border border-red-200 px-3 py-1.5 text-red-700 hover:bg-red-50">
                        Hapus
                      </button>
                    </form>
                  ) : (
                    <span className="text-xs text-slate-400">Tidak bisa dihapus (sudah ada pesanan)</span>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
