"use client";

import Link from "next/link";
import { useActionState } from "react";
import { loginAction, registerAction } from "@/app/actions/auth";

type FormState = { error?: string };
const initial: FormState = {};

const inputClass =
  "mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-blue-600 focus:outline-none";

export default function AuthForm({ mode }: { mode: "login" | "register" }) {
  const isRegister = mode === "register";
  const [state, action, pending] = useActionState(
    isRegister ? registerAction : loginAction,
    initial,
  );

  return (
    <div className="mx-auto max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <h1 className="text-2xl font-bold">{isRegister ? "Daftar Akun" : "Masuk"}</h1>

      <form action={action} className="mt-6 space-y-4">
        {isRegister && (
          <label className="block text-sm font-medium">
            Nama lengkap
            <input name="name" required className={inputClass} />
          </label>
        )}
        <label className="block text-sm font-medium">
          Email
          <input name="email" type="email" required className={inputClass} />
        </label>
        {isRegister && (
          <label className="block text-sm font-medium">
            No. HP (opsional)
            <input name="phone" type="tel" className={inputClass} />
          </label>
        )}
        <label className="block text-sm font-medium">
          Password
          <input
            name="password"
            type="password"
            required
            minLength={isRegister ? 8 : undefined}
            className={inputClass}
          />
          {isRegister && (
            <span className="text-xs font-normal text-slate-500">
              Minimal 8 karakter
            </span>
          )}
        </label>

        {state.error && (
          <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
            {state.error}
          </p>
        )}

        <button
          type="submit"
          disabled={pending}
          className="w-full rounded-lg bg-blue-700 px-4 py-2 font-medium text-white hover:bg-blue-800 disabled:opacity-60"
        >
          {pending ? "Memproses..." : isRegister ? "Daftar" : "Masuk"}
        </button>
      </form>

      <p className="mt-4 text-center text-sm text-slate-600">
        {isRegister ? (
          <>
            Sudah punya akun?{" "}
            <Link href="/login" className="text-blue-700 hover:underline">
              Masuk
            </Link>
          </>
        ) : (
          <>
            Belum punya akun?{" "}
            <Link href="/register" className="text-blue-700 hover:underline">
              Daftar
            </Link>
          </>
        )}
      </p>
    </div>
  );
}
