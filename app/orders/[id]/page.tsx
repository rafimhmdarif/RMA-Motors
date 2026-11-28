import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { cancelOrderAction, payOrderAction } from "@/app/actions/order";
import { formatRupiah } from "@/lib/format";
import { orderStatus } from "@/lib/orderStatus";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/session";

export default async function OrderDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const orderId = Number(id);
  if (!Number.isInteger(orderId)) notFound();

  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const order = await prisma.order.findUnique({
    where: { id: orderId },
    include: { car: true },
  });
  // Pesanan milik orang lain diperlakukan seperti tidak ada.
  if (!order || order.buyerId !== user.id) notFound();

  const status = orderStatus(order.status);
  const rows = [
    ["Nama pembeli", order.buyerName],
    ["No. HP", order.phone],
    ["Alamat", order.address],
    ["Metode pembayaran", order.paymentMethod],
  ];

  return (
    <div className="mx-auto max-w-2xl">
      <Link href="/orders" className="text-sm text-blue-700 hover:underline">
        ← Semua pesanan
      </Link>

      <div className="mt-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm text-slate-500">Pesanan #{order.id}</p>
            <h1 className="text-xl font-bold">{order.car.title}</h1>
          </div>
          <span className={`rounded-full px-3 py-1 text-sm font-medium ${status.className}`}>
            {status.label}
          </span>
        </div>

        <p className="mt-4 text-3xl font-bold text-blue-700">{formatRupiah(order.totalPrice)}</p>

        <dl className="mt-6 divide-y divide-slate-100 text-sm">
          {rows.map(([label, value]) => (
            <div key={label} className="flex justify-between gap-4 py-2">
              <dt className="text-slate-500">{label}</dt>
              <dd className="text-right font-medium">{value}</dd>
            </div>
          ))}
        </dl>

        {order.status === "PENDING_PAYMENT" && (
          <div className="mt-6 space-y-3">
            <p className="rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-800">
              Demo portofolio: tombol di bawah hanya mensimulasikan pembayaran. Tidak ada uang sungguhan.
            </p>
            <form action={payOrderAction}>
              <input type="hidden" name="orderId" value={order.id} />
              <button type="submit" className="w-full rounded-lg bg-blue-700 px-4 py-3 font-medium text-white hover:bg-blue-800">
                Bayar Sekarang (Simulasi)
              </button>
            </form>
            <form action={cancelOrderAction}>
              <input type="hidden" name="orderId" value={order.id} />
              <button type="submit" className="w-full rounded-lg border border-slate-300 px-4 py-3 font-medium hover:bg-slate-50">
                Batalkan Pesanan
              </button>
            </form>
          </div>
        )}

        {order.status === "PAID" && (
          <p className="mt-6 rounded-lg bg-green-50 px-3 py-2 text-sm text-green-800">
            Pembayaran (simulasi) berhasil. Mobil ini sekarang berstatus terjual.
          </p>
        )}
      </div>
    </div>
  );
}
