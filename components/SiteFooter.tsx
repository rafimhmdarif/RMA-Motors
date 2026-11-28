import Link from "next/link";
import { prisma } from "@/lib/prisma";

export default async function SiteFooter() {
  const brands = await prisma.car.findMany({
    where: { status: "AVAILABLE" },
    select: { brand: true },
    distinct: ["brand"],
    orderBy: { brand: "asc" },
    take: 5,
  });

  const link = "text-slate-600 hover:text-blue-700";

  return (
    <footer className="mt-16 border-t border-slate-200 bg-blue-50/60">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="text-xl font-bold text-blue-800">RMA Motors</p>
          <p className="mt-2 text-sm text-slate-600">
            Marketplace jual beli mobil bekas. Proyek portofolio yang dibuat dengan Next.js dan SQL.
          </p>
        </div>

        <div>
          <p className="font-semibold">Navigasi</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link href="/cars" className={link}>Cari Mobil</Link></li>
            <li><Link href="/sell/new" className={link}>Jual Mobil</Link></li>
            <li><Link href="/favorites" className={link}>Favorit</Link></li>
            <li><Link href="/about" className={link}>Tentang Kami</Link></li>
          </ul>
        </div>

        <div>
          <p className="font-semibold">Merek Tersedia</p>
          <ul className="mt-3 space-y-2 text-sm">
            {brands.map((b) => (
              <li key={b.brand}>
                <Link href={`/cars?brand=${encodeURIComponent(b.brand)}`} className={link}>
                  {b.brand}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-semibold">Pembuat</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>Rafi Muhammad Arif</li>
            <li><a href="https://github.com/rafimhmdarif" className={link} target="_blank" rel="noreferrer">GitHub</a></li>
            <li><a href="https://rafi-arif.vercel.app" className={link} target="_blank" rel="noreferrer">Portofolio</a></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-200 px-4 py-4 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} RMA Motors. Proyek demo: data mobil dan pembayaran hanya contoh.
      </div>
    </footer>
  );
}
