import Link from "next/link";
import CarCard from "@/components/CarCard";
import CarSlider from "@/components/CarSlider";
import HeroSlider from "@/components/HeroSlider";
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

  // Foto latar hero: foto pertama dari mobil-mobil terbaru yang tersedia (maks. 5).
  const slides = [
  {
    src: "https://phai763izercm8p1.public.blob.vercel-storage.com/supercar-1.jpg",
    title: "Supercar 1",
    href: "/cars",
  },
  {
    src: "https://phai763izercm8p1.public.blob.vercel-storage.com/supercar-2.jpg",
    title: "Supercar 2",
    href: "/cars",
  },
  {
    src: "https://phai763izercm8p1.public.blob.vercel-storage.com/supercar-3.jpg",
    title: "Supercar 3",
    href: "/cars",
  },
  {
    src: "https://phai763izercm8p1.public.blob.vercel-storage.com/supercar-4.jpg",
    title: "Supercar 4",
    href: "/cars",
  },
  {
    src: "https://phai763izercm8p1.public.blob.vercel-storage.com/supercar-5.jpg",
    title: "Supercar 5",
    href: "/cars",
  },
];

  return (
    <div>
      {/* Hero selebar layar */}
      <section
        className={`relative left-1/2 -mt-8 flex min-h-[80vh] w-screen -translate-x-1/2 items-center overflow-hidden pb-28 pt-28 text-white sm:min-h-[88vh] ${
          slides.length ? "bg-slate-900" : "bg-gradient-to-br from-slate-900 via-blue-900 to-sky-500"
        }`}
      >
        <HeroSlider slides={slides} />

        <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sky-200">
            RMA Motors &middot; Marketplace Mobil Bekas
          </p>
          <h1 className="mt-5 max-w-3xl font-[family-name:var(--font-display)] text-5xl font-semibold leading-[1.05] sm:text-6xl lg:text-7xl">
            Beli mobil
            <br />
            <em className="font-medium text-sky-200">impianmu, lebih cepat &amp; lebih mudah.</em>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-blue-50/90 sm:text-lg">
            Jelajahi mobil bekas pilihan, bandingkan lewat foto dan spesifikasi, lalu pesan langsung dari satu tempat.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/cars" className="rounded-full bg-white px-7 py-3 font-semibold text-blue-800 shadow-lg hover:bg-blue-50">
              Cari Mobil
            </Link>
            <Link href="/sell/new" className="rounded-full border border-white/70 px-7 py-3 font-semibold text-white backdrop-blur hover:bg-white/15">
              Jual Mobil
            </Link>
          </div>
        </div>
      </section>

      {/* Kotak pencarian menumpuk di tepi bawah hero */}
      <form
        action="/cars"
        className="relative z-10 -mt-14 grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xl sm:grid-cols-2 lg:grid-cols-5"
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
