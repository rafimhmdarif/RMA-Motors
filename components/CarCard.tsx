import Link from "next/link";
import { formatKm, formatRupiah } from "@/lib/format";
import CarPlaceholder from "@/components/CarPlaceholder";

type CarCardProps = {
  car: {
    id: number;
    title: string;
    year: number;
    price: number;
    mileage: number;
    transmission: string;
    city: string;
    images: { url: string }[];
  };
};

export default function CarCard({ car }: CarCardProps) {
  const photo = car.images[0]?.url;

  return (
    <Link
      href={`/cars/${car.id}`}
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <div className="h-44 overflow-hidden bg-slate-200">
        {photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={photo}
            alt={car.title}
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
        ) : (
          <CarPlaceholder className="h-full w-full" />
        )}
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h2 className="line-clamp-2 font-semibold group-hover:text-blue-700">{car.title}</h2>
        <p className="mt-2 text-lg font-bold text-blue-700">{formatRupiah(car.price)}</p>
        <p className="mt-2 text-sm text-slate-600">
          {car.year} · {formatKm(car.mileage)} · {car.transmission}
        </p>
        <p className="mt-1 text-sm text-slate-500">{car.city}</p>
        <span className="mt-4 inline-block self-start rounded-lg border border-blue-700 px-3 py-1 text-sm font-medium text-blue-700 group-hover:bg-blue-700 group-hover:text-white">
          Lihat Detail
        </span>
      </div>
    </Link>
  );
}
