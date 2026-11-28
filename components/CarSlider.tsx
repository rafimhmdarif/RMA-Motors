"use client";

import Link from "next/link";
import { useRef } from "react";

export default function CarSlider({
  title,
  href,
  children,
}: {
  title: string;
  href?: string;
  children: React.ReactNode;
}) {
  const track = useRef<HTMLDivElement>(null);

  function scroll(direction: 1 | -1) {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: direction * el.clientWidth * 0.8, behavior: "smooth" });
  }

  const arrow =
    "flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 bg-white text-lg hover:bg-slate-50";

  return (
    <section>
      <div className="mb-4 flex items-center justify-between gap-4">
        <h2 className="text-2xl font-bold">{title}</h2>
        <div className="flex items-center gap-3">
          {href && (
            <Link href={href} className="hidden text-sm font-medium text-blue-700 hover:underline sm:block">
              Lihat semua
            </Link>
          )}
          <button type="button" onClick={() => scroll(-1)} aria-label="Geser ke kiri" className={arrow}>
            ‹
          </button>
          <button type="button" onClick={() => scroll(1)} aria-label="Geser ke kanan" className={arrow}>
            ›
          </button>
        </div>
      </div>

      <div
        ref={track}
        className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-2"
      >
        {children}
      </div>
    </section>
  );
}
