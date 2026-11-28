"use client";

import { useActionState } from "react";
import { createOrderAction } from "@/app/actions/order";
import { PAYMENT_METHODS } from "@/lib/orderStatus";

type FormState = { error?: string };
const initial: FormState = {};

const inputClass =
  "mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-blue-600 focus:outline-none";

export default function CheckoutForm({
  carId,
  defaultName,
  defaultPhone,
}: {
  carId: number;
  defaultName: string;
  defaultPhone: string;
}) {
  const [state, action, pending] = useActionState(createOrderAction, initial);

  return (
    <form action={action} className="space-y-4">
      <input type="hidden" name="carId" value={carId} />

      <label className="block text-sm font-medium">
        Nama pembeli
        <input name="buyerName" required defaultValue={defaultName} className={inputClass} />
      </label>
      <label className="block text-sm font-medium">
        No. HP
        <input name="phone" type="tel" required defaultValue={defaultPhone} className={inputClass} />
      </label>
      <label className="block text-sm font-medium">
        Alamat
        <textarea name="address" required rows={3} className={inputClass} />
      </label>
      <label className="block text-sm font-medium">
        Metode pembayaran
        <select name="paymentMethod" required defaultValue="" className={inputClass}>
          <option value="" disabled>
            Pilih metode
          </option>
          {PAYMENT_METHODS.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
      </label>

      {state.error && (
        <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{state.error}</p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-lg bg-blue-700 px-4 py-3 font-medium text-white hover:bg-blue-800 disabled:opacity-60"
      >
        {pending ? "Memproses..." : "Buat Pesanan"}
      </button>
    </form>
  );
}
