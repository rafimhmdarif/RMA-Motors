"use client";

import { useActionState } from "react";
import { createCarAction, updateCarAction } from "@/app/actions/car";

type FormState = { error?: string };
const initial: FormState = {};

type CarDefaults = {
  id: number;
  title: string;
  brand: string;
  model: string;
  year: number;
  price: number;
  mileage: number;
  transmission: string;
  fuel: string;
  city: string;
  description: string;
};

type Props =
  | { mode: "create" }
  | { mode: "edit"; car: CarDefaults; images: { id: number; url: string }[] };

const inputClass =
  "mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-blue-600 focus:outline-none";

export default function CarForm(props: Props) {
  const isEdit = props.mode === "edit";
  const car = props.mode === "edit" ? props.car : null;
  const [state, action, pending] = useActionState(
    isEdit ? updateCarAction : createCarAction,
    initial,
  );

  return (
    <form action={action} className="space-y-4">
      {car && <input type="hidden" name="carId" value={car.id} />}

      <label className="block text-sm font-medium">
        Judul iklan
        <input name="title" required defaultValue={car?.title} placeholder="Contoh: Toyota Avanza 1.3 G MT 2018" className={inputClass} />
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-medium">
          Merek
          <input name="brand" required defaultValue={car?.brand} placeholder="Toyota" className={inputClass} />
        </label>
        <label className="block text-sm font-medium">
          Model
          <input name="model" required defaultValue={car?.model} placeholder="Avanza" className={inputClass} />
        </label>
        <label className="block text-sm font-medium">
          Tahun
          <input name="year" type="number" required defaultValue={car?.year} className={inputClass} />
        </label>
        <label className="block text-sm font-medium">
          Harga (Rp)
          <input name="price" type="number" required defaultValue={car?.price} className={inputClass} />
        </label>
        <label className="block text-sm font-medium">
          Kilometer
          <input name="mileage" type="number" min={0} required defaultValue={car?.mileage} className={inputClass} />
        </label>
        <label className="block text-sm font-medium">
          Kota
          <input name="city" required defaultValue={car?.city} className={inputClass} />
        </label>
        <label className="block text-sm font-medium">
          Transmisi
          <select name="transmission" required defaultValue={car?.transmission ?? ""} className={inputClass}>
            <option value="" disabled>Pilih</option>
            <option>Manual</option>
            <option>Automatic</option>
          </select>
        </label>
        <label className="block text-sm font-medium">
          Bahan bakar
          <select name="fuel" required defaultValue={car?.fuel ?? ""} className={inputClass}>
            <option value="" disabled>Pilih</option>
            <option>Bensin</option>
            <option>Diesel</option>
            <option>Hybrid</option>
            <option>Listrik</option>
          </select>
        </label>
      </div>

      <label className="block text-sm font-medium">
        Deskripsi
        <textarea name="description" required rows={4} defaultValue={car?.description} className={inputClass} />
      </label>

      {props.mode === "edit" && props.images.length > 0 && (
        <div>
          <p className="text-sm font-medium">Foto saat ini (centang untuk menghapus)</p>
          <div className="mt-2 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {props.images.map((img) => (
              <label key={img.id} className="block text-xs">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img.url} alt="" className="h-24 w-full rounded-lg object-cover" />
                <span className="mt-1 flex items-center gap-1">
                  <input type="checkbox" name="removeImage" value={img.id} /> Hapus
                </span>
              </label>
            ))}
          </div>
        </div>
      )}

      <label className="block text-sm font-medium">
        {isEdit ? "Tambah foto" : "Foto"} (maks 4 foto, tiap foto maks 3 MB, total maks 4 MB per simpan, JPG/PNG/WebP)
        <input
          name="photos"
          type="file"
          multiple
          accept="image/jpeg,image/png,image/webp"
          className="mt-1 block w-full text-sm"
        />
      </label>

      {state.error && (
        <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{state.error}</p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-lg bg-blue-700 px-4 py-3 font-medium text-white hover:bg-blue-800 disabled:opacity-60"
      >
        {pending ? "Menyimpan..." : isEdit ? "Simpan Perubahan" : "Pasang Iklan"}
      </button>
    </form>
  );
}
