import { redirect } from "next/navigation";
import CarForm from "@/components/CarForm";
import { getCurrentUser } from "@/lib/session";

export default async function NewCarPage() {
  if (!(await getCurrentUser())) redirect("/login");

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="text-2xl font-bold">Pasang Iklan Mobil</h1>
      <div className="mt-6 rounded-xl border border-slate-200 bg-white p-6">
        <CarForm mode="create" />
      </div>
    </div>
  );
}
