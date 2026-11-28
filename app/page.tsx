import { existsSync } from "fs";
import path from "path";
import Link from "next/link";
import CarCard from "@/components/CarCard";
import CarSlider from "@/components/CarSlider";
import { prisma } from "@/lib/prisma";

const selectClass =
  "w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-700 focus:border-blue-600 focus:outline-none";

const features = [
  {
    title: "Akun Terlindungi",
    text: "Password disimpan dalam bentuk terenkripsi (hash), bukan teks biasa.",
    icon: <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3zM9 12l2 2 4-4" />,
  },
  {
    title: "Mudah Dicari",
    text: "Filter berdasarkan merek, model, tahun, dan transmisi, lalu urutkan sesuai harga.",
    icon: <path d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-5-5" />,
  },
  {
    title: "Checkout Cepat",
    text: "Beberapa langkah saja dari memilih mobil sampai pesanan tercatat.",
    icon: <path d="M12 6v6l4 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z" />,
  },
  {
    title: "Pasang Iklan Sendiri",
    text: "Unggah foto, atur harga, dan kelola iklan dari satu halaman.",
    icon: <path d="M12 16V4m0 0L8 8m4-4l4 4M4 20h16" />,
  },
];

export default async function Home() {
  const [featured, brands, models, years] = await Promise.all([
    prisma.car.findMany({
      where: { status: "AVAILABLE" },
      orderBy: { createdAt: "desc" },
      take: 8,
      include: { images: { take: 1 } },
    }),
    prisma.car.findMany({
      where: { status: "AVAILABLE" },
      select: { brand: true },
      distinct: ["brand"],
      orderBy: { brand: "asc" },
    }),
    prisma.car.findMany({
      where: { status: "AVAILABLE" },
      select: { model: true },
      distinct: ["model"],
      orderBy: { model: "asc" },
    }),
    prisma.car.findMany({
      where: { status: "AVAILABLE" },
      select: { year: true },
      distinct: ["year"],
      orderBy: { year: "desc" },
    }),
  ]);

  // Foto hero opsional: taruh file bernama hero.jpg di folder public.
  const hasHeroPhoto = existsSync(path.join(process.cwd(), "public", "hero.jpg"));
  const heroStyle = hasHeroPhoto
    ? {
        backgroundImage:
          "linear-gradient(90deg, rgba(15,23,42,0.85), rgba(15,23,42,0.35)), url(/hero.jpg)",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }
    : undefined;

  return (
    <div>
      {/* Hero selebar layar */}
      <section
        style={heroStyle}
        className={`relative left-1/2 -mt-8 w-screen -translate-x-1/2 overflow-hidden pb-24 pt-16 text-white sm:pb-28 sm:pt-24 ${
          hasHeroPhoto ? "" : "bg-gradient-to-br from-slate-900 via-blue-900 to-orange-400"
        }`}
      >
        <div className="mx-auto max-w-6xl px-4">
          <h1 className="max-w-xl text-4xl font-bold leading-tight sm:text-5xl">
            Beli Mobil Impianmu. Lebih Cepat, Lebih Mudah.
          </h1>
          <p className="mt-4 max-w-lg text-base text-blue-100 sm:text-lg">
            Jelajahi mobil bekas pilihan, bandingkan lewat foto dan spesifikasi, lalu pesan langsung dari satu tempat.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/cars" className="rounded-lg bg-white px-5 py-2.5 font-medium text-blue-800 hover:bg-blue-50">
              Cari Mobil
            </Link>
            <Link href="/sell/new" className="rounded-lg border border-white/70 px-5 py-2.5 font-medium text-white hover:bg-white/10">
              Jual Mobil
            </Link>
          </div>
        </div>
      </section>

      {/* Kotak pencarian menumpuk di tepi bawah hero */}
      <form
        action="/cars"
        className="relative z-10 -mt-12 grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-lg sm:grid-cols-2 lg:grid-cols-5"
      >
        <select name="brand" defaultValue="" aria-label="Merek" className={selectClass}>
          <option value="">Merek</option>
          {brands.map((b) => (
            <option key={b.brand} value={b.brand}>{b.brand}</option>
          ))}
        </select>
        <select name="model" defaultValue="" aria-label="Model" className={selectClass}>
          <option value="">Model</option>
          {models.map((m) => (
            <option key={m.model} value={m.model}>{m.model}</option>
          ))}
        </select>
        <select name="minYear" defaultValue="" aria-label="Tahun minimal" className={selectClass}>
          <option value="">Tahun (minimal)</option>
          {years.map((y) => (
            <option key={y.year} value={y.year}>{y.year}</option>
          ))}
        </select>
        <select name="transmission" defaultValue="" aria-label="Transmisi" className={selectClass}>
          <option value="">Transmisi</option>
          <option value="Manual">Manual</option>
          <option value="Automatic">Automatic</option>
        </select>
        <button
          type="submit"
          className="flex items-center justify-center gap-2 rounded-lg bg-blue-700 px-4 py-2.5 font-medium text-white hover:bg-blue-800"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-5-5" />
          </svg>
          Cari
        </button>
      </form>

      {/* Slider mobil unggulan */}
      <div className="mt-12">
        <CarSlider title="Mobil Unggulan" href="/cars">
          {featured.map((car) => (
            <div key={car.id} className="w-64 shrink-0 snap-start sm:w-72">
              <CarCard car={car} />
            </div>
          ))}
        </CarSlider>
      </div>

      {/* Mengapa memilih */}
      <section className="mt-16">
        <h2 className="text-2xl font-bold text-blue-800">Mengapa Memilih RMA Motors?</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <div key={f.title} className="rounded-xl border border-slate-200 bg-white p-5 text-center shadow-sm">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-blue-700">
                <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {f.icon}
                </svg>
              </div>
              <h3 className="mt-4 font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{f.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
