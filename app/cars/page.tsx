import type { Prisma } from "@prisma/client";
import CarCard from "@/components/CarCard";
import { prisma } from "@/lib/prisma";

type SearchParams = Promise<{
  q?: string;
  brand?: string;
  model?: string;
  minYear?: string;
  transmission?: string;
  sort?: string;
}>;

const fieldClass =
  "rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-blue-600 focus:outline-none";

export default async function CarsPage({ searchParams }: { searchParams: SearchParams }) {
  const {
    q = "",
    brand = "",
    model = "",
    minYear = "",
    transmission = "",
    sort = "newest",
  } = await searchParams;

  const minYearNum = Number(minYear);

  const where: Prisma.CarWhereInput = {
    status: "AVAILABLE",
    ...(brand ? { brand } : {}),
    ...(model ? { model } : {}),
    ...(transmission ? { transmission } : {}),
    ...(minYear && Number.isInteger(minYearNum) ? { year: { gte: minYearNum } } : {}),
    ...(q
      ? {
          OR: [
            { title: { contains: q } },
            { model: { contains: q } },
            { city: { contains: q } },
          ],
        }
      : {}),
  };

  const orderBy: Prisma.CarOrderByWithRelationInput =
    sort === "price_asc"
      ? { price: "asc" }
      : sort === "price_desc"
        ? { price: "desc" }
        : sort === "year_desc"
          ? { year: "desc" }
          : { createdAt: "desc" };

  const available = { status: "AVAILABLE" } as const;
  const [cars, brands, models, years] = await Promise.all([
    prisma.car.findMany({ where, orderBy, include: { images: { take: 1 } } }),
    prisma.car.findMany({ where: available, select: { brand: true }, distinct: ["brand"], orderBy: { brand: "asc" } }),
    prisma.car.findMany({ where: available, select: { model: true }, distinct: ["model"], orderBy: { model: "asc" } }),
    prisma.car.findMany({ where: available, select: { year: true }, distinct: ["year"], orderBy: { year: "desc" } }),
  ]);

  return (
    <div>
      <h1 className="text-2xl font-bold">Cari Mobil Bekas</h1>

      <form className="mt-4 grid gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:grid-cols-2 lg:grid-cols-4">
        <input
          name="q"
          defaultValue={q}
          placeholder="Cari nama, model, atau kota"
          className={`${fieldClass} sm:col-span-2 lg:col-span-4`}
        />
        <select name="brand" defaultValue={brand} className={fieldClass}>
          <option value="">Semua merek</option>
          {brands.map((b) => (
            <option key={b.brand} value={b.brand}>{b.brand}</option>
          ))}
        </select>
        <select name="model" defaultValue={model} className={fieldClass}>
          <option value="">Semua model</option>
          {models.map((m) => (
            <option key={m.model} value={m.model}>{m.model}</option>
          ))}
        </select>
        <select name="minYear" defaultValue={minYear} className={fieldClass}>
          <option value="">Tahun (minimal)</option>
          {years.map((y) => (
            <option key={y.year} value={y.year}>{y.year}</option>
          ))}
        </select>
        <select name="transmission" defaultValue={transmission} className={fieldClass}>
          <option value="">Semua transmisi</option>
          <option value="Manual">Manual</option>
          <option value="Automatic">Automatic</option>
        </select>
        <select name="sort" defaultValue={sort} className={`${fieldClass} lg:col-span-2`}>
          <option value="newest">Terbaru</option>
          <option value="price_asc">Harga termurah</option>
          <option value="price_desc">Harga termahal</option>
          <option value="year_desc">Tahun terbaru</option>
        </select>
        <button
          type="submit"
          className="rounded-lg bg-blue-700 px-4 py-2 font-medium text-white hover:bg-blue-800 lg:col-span-2"
        >
          Cari
        </button>
      </form>

      <p className="mt-6 text-sm text-slate-500">{cars.length} mobil ditemukan</p>

      {cars.length === 0 ? (
        <p className="mt-8 text-center text-slate-500">Tidak ada mobil yang cocok dengan pencarian.</p>
      ) : (
        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {cars.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
      )}
    </div>
  );
}
