import { redirect } from "next/navigation";
import CarCard from "@/components/CarCard";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/session";

export default async function FavoritesPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const favorites = await prisma.favorite.findMany({
    where: { userId: user.id },
    orderBy: { id: "desc" },
    include: { car: { include: { images: { take: 1 } } } },
  });

  return (
    <div>
      <h1 className="text-2xl font-bold">Favorit Saya</h1>

      {favorites.length === 0 ? (
        <p className="mt-6 text-slate-500">
          Belum ada mobil favorit. Buka halaman detail mobil lalu klik &quot;Simpan ke Favorit&quot;.
        </p>
      ) : (
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {favorites.map((fav) => (
            <CarCard key={fav.id} car={fav.car} />
          ))}
        </div>
      )}
    </div>
  );
}
