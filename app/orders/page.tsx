import Link from "next/link";
import { redirect } from "next/navigation";
import { formatRupiah } from "@/lib/format";
import { orderStatus } from "@/lib/orderStatus";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/session";

export default async function OrdersPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const orders = await prisma.order.findMany({
    where: { buyerId: user.id },
    orderBy: { createdAt: "desc" },
    include: { car: { select: { title: true } } },
  });

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="text-2xl font-bold">Pesanan Saya</h1>

      {orders.length === 0 ? (
        <p className="mt-6 text-slate-500">Belum ada pesanan.</p>
      ) : (
        <ul className="mt-6 space-y-3">
          {orders.map((order) => {
            const status = orderStatus(order.status);
            return (
              <li key={order.id}>
                <Link
                  href={`/orders/${order.id}`}
                  className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 hover:shadow-md"
                >
                  <div>
                    <p className="font-semibold">{order.car.title}</p>
                    <p className="text-sm text-slate-500">
                      Pesanan #{order.id} · {order.createdAt.toLocaleDateString("id-ID")}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-blue-700">{formatRupiah(order.totalPrice)}</p>
                    <span className={`mt-1 inline-block rounded-full px-2 py-0.5 text-xs font-medium ${status.className}`}>
                      {status.label}
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
