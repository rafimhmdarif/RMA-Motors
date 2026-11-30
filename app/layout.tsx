import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import Link from "next/link";
import { logoutAction } from "@/app/actions/auth";
import HeaderShell from "@/components/HeaderShell";
import SiteFooter from "@/components/SiteFooter";
import { getCurrentUser } from "@/lib/session";
import "./globals.css";

const display = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});
const body = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "RMA Motors — Jual Beli Mobil Bekas",
  description:
    "RMA Motors: demo marketplace jual beli mobil bekas (proyek portofolio, data contoh).",
};

function Logo() {
  return (
    <Link href="/" className="on-hero flex items-center gap-2 text-xl font-bold text-blue-800">
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor" aria-hidden="true">
        <path d="M5 11l1.5-4.2A2 2 0 0 1 8.4 5.5h7.2a2 2 0 0 1 1.9 1.3L19 11h.5A1.5 1.5 0 0 1 21 12.5V17a1 1 0 0 1-1 1h-1v1.5a1 1 0 0 1-1 1h-1.5a1 1 0 0 1-1-1V18h-9v1.5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V18H3a1 1 0 0 1-1-1v-4.5A1.5 1.5 0 0 1 3.5 11H5zm2.1 0h9.8l-1-2.8a.5.5 0 0 0-.5-.2H8.6a.5.5 0 0 0-.5.2L7.1 11zM6.5 14a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm11 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2z" />
      </svg>
      <span>
        RMA <span className="on-hero font-semibold text-slate-700">Motors</span>
      </span>
    </Link>
  );
}

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const user = await getCurrentUser();
  const navLink =
    "on-hero rounded-lg px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-700";
  const menuLink = "block rounded-lg px-3 py-2 text-sm hover:bg-slate-50";

  return (
    <html lang="id">
      <body className={`${display.variable} ${body.variable} flex min-h-screen flex-col antialiased`}>
        <HeaderShell>
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-3">
            <Logo />

            <nav className="order-last flex w-full justify-center gap-1 sm:order-none sm:w-auto">
              <Link href="/cars" className={navLink}>Cari Mobil</Link>
              <Link href="/sell/new" className={navLink}>Jual Mobil</Link>
              <Link href="/about" className={navLink}>Tentang Kami</Link>
            </nav>

            {user ? (
              <details className="relative">
                <summary className="on-hero flex cursor-pointer list-none items-center gap-1 rounded-lg border border-slate-300 px-3 py-1.5 text-sm hover:bg-slate-50">
                  Halo, {user.name} <span aria-hidden="true">▾</span>
                </summary>
                <div className="absolute right-0 mt-2 w-52 rounded-xl border border-slate-200 bg-white p-2 shadow-lg">
                  <Link href="/favorites" className={menuLink}>Favorit</Link>
                  <Link href="/sell" className={menuLink}>Iklan Saya</Link>
                  <Link href="/orders" className={menuLink}>Pesanan Saya</Link>
                  <form action={logoutAction}>
                    <button type="submit" className="w-full rounded-lg px-3 py-2 text-left text-sm text-red-700 hover:bg-red-50">
                      Keluar
                    </button>
                  </form>
                </div>
              </details>
            ) : (
              <Link
                href="/login"
                className="on-hero on-hero-outline rounded-lg border border-blue-700 px-4 py-1.5 text-sm font-medium text-blue-700 hover:bg-blue-700 hover:text-white"
              >
                Login/Daftar
              </Link>
            )}
          </div>
        </HeaderShell>

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
