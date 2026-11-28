export const ORDER_STATUS: Record<string, { label: string; className: string }> = {
  PENDING_PAYMENT: { label: "Menunggu Pembayaran", className: "bg-amber-100 text-amber-800" },
  PAID: { label: "Sudah Dibayar", className: "bg-green-100 text-green-800" },
  CANCELLED: { label: "Dibatalkan", className: "bg-slate-200 text-slate-600" },
};

export function orderStatus(status: string) {
  return ORDER_STATUS[status] ?? { label: status, className: "bg-slate-200 text-slate-600" };
}

export const PAYMENT_METHODS = ["Transfer Bank", "Virtual Account", "E-Wallet"];
