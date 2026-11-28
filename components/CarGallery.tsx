"use client";

import { useState } from "react";
import CarPlaceholder from "@/components/CarPlaceholder";

export default function CarGallery({
  images,
  title,
}: {
  images: { id: number; url: string }[];
  title: string;
}) {
  const [index, setIndex] = useState(0);

  if (images.length === 0) {
    return <CarPlaceholder className="h-72 rounded-xl sm:h-96" />;
  }

  const current = images[index];
  const go = (step: number) => setIndex((i) => (i + step + images.length) % images.length);
  const arrow =
    "absolute top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-xl shadow hover:bg-white";

  return (
    <div>
      <div className="relative h-72 overflow-hidden rounded-xl bg-slate-200 sm:h-96">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={current.url} alt={`${title} - foto ${index + 1}`} className="h-full w-full object-cover" />

        {images.length > 1 && (
          <>
            <button type="button" onClick={() => go(-1)} aria-label="Foto sebelumnya" className={`${arrow} left-3`}>
              ‹
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Foto berikutnya" className={`${arrow} right-3`}>
              ›
            </button>
            <span className="absolute bottom-3 right-3 rounded-full bg-black/60 px-3 py-1 text-xs text-white">
              {index + 1} / {images.length}
            </span>
          </>
        )}
      </div>

      {images.length > 1 && (
        <div className="mt-3 grid grid-cols-4 gap-3">
          {images.map((img, i) => (
            <button
              key={img.id}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Lihat foto ${i + 1}`}
              className={`overflow-hidden rounded-lg border-2 ${
                i === index ? "border-blue-700" : "border-transparent opacity-70 hover:opacity-100"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img.url} alt="" className="h-20 w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
