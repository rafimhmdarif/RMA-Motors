import Link from "next/link";

const stack = [
  "Next.js (App Router) dan TypeScript",
  "Tailwind CSS untuk tampilan",
  "Prisma ORM dengan database SQL (SQLite saat development)",
  "Autentikasi dengan sesi cookie dan password ter-hash (bcrypt)",
];

const features = [
  "Pencarian dan filter mobil (merek, model, tahun, transmisi, harga)",
  "Halaman detail dengan galeri foto",
  "Register, login, dan logout",
  "Pasang, edit, dan hapus iklan dengan upload foto",
  "Favorit",
  "Checkout dan riwayat pesanan (pembayaran hanya simulasi)",
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="text-3xl font-bold">Tentang RMA Motors</h1>
      <p className="mt-4 text-slate-700">
        RMA Motors adalah proyek portofolio berupa marketplace jual beli mobil bekas. Seluruh data mobil
        dan pembayaran di dalamnya hanya contoh untuk demonstrasi, bukan transaksi sungguhan.
      </p>

      <h2 className="mt-8 text-xl font-semibold">Fitur</h2>
      <ul className="mt-3 list-disc space-y-1 pl-5 text-slate-700">
        {features.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>

      <h2 className="mt-8 text-xl font-semibold">Teknologi</h2>
      <ul className="mt-3 list-disc space-y-1 pl-5 text-slate-700">
        {stack.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>

      <h2 className="mt-8 text-xl font-semibold">Pembuat</h2>
      <p className="mt-3 text-slate-700">
        Dibuat oleh Rafi Muhammad Arif, mahasiswa Teknik Informatika Universitas Widyatama. Proyek ini
        dibuat ulang sebagai versi pribadi dari proyek kelompok kuliah.
      </p>
      <p className="mt-3 flex gap-4 text-blue-700">
        <a href="https://github.com/rafimhmdarif" target="_blank" rel="noreferrer" className="hover:underline">GitHub</a>
        <a href="https://rafi-arif.vercel.app" target="_blank" rel="noreferrer" className="hover:underline">Portofolio</a>
        <Link href="/cars" className="hover:underline">Mulai cari mobil</Link>
      </p>
    </div>
  );
}
