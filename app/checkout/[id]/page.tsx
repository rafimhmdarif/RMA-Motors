import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import CheckoutForm from "@/components/CheckoutForm";
import { formatRupiah } from "@/lib/format";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/session";

function Notice({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-md rounded-xl border border-slate-200 bg-white p-6 text-center">
      <p>{children}</p>
      <Link href="/" className="mt-4 inline-block text-blue-700 hover:underline">
        ← Kembali ke daftar mobil
      </Link>
    </div>
  );
}

export default async function CheckoutPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const carId = Number(id);
  if (!Number.isInteger(carId)) notFound();

  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const car = await prisma.car.findUnique({ where: { id: carId } });
  if (!car) notFound();

  if (car.sellerId === user.id) {
    return <Notice>Kamu tidak bisa membeli mobil milikmu sendiri.</Notice>;
  }
  if (car.status !== "AVAILABLE") {
    return <Notice>Maaf, mobil ini sudah tidak tersedia.</Notice>;
  }

  const profile = await prisma.user.findUnique({
    where: { id: user.id },
    select: { phone: true },
  });

  return (
    <div className="mx-auto max-w-4xl">
      <h1 className="text-2xl font-bold">Checkout</h1>

      <div className="mt-6 grid gap-8 md:grid-cols-5">
        <div className="rounded-xl border border-slate-200 bg-white p-6 md:col-span-3">
          <CheckoutForm
            carId={car.id}
            defaultName={user.name}
            defaultPhone={profile?.phone ?? ""}
          />
        </div>

        <aside className="h-fit rounded-xl border border-slate-200 bg-white p-6 md:col-span-2">
          <h2 className="font-semibold">Ringkasan</h2>
          <p className="mt-3">{car.title}</p>
          <p className="text-sm text-slate-500">
            {car.year} · {car.city}
          </p>
          <p className="mt-4 text-sm text-slate-500">Total</p>
          <p className="text-2xl font-bold text-blue-700">{formatRupiah(car.price)}</p>
          <p className="mt-4 rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-800">
            Ini demo portofolio. Pembayaran hanya simulasi, tidak ada uang sungguhan.
          </p>
        </aside>
      </div>
    </div>
  );
}
