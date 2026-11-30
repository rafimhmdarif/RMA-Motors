"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

export type HeroSlide = { src: string; title: string; href: string };

export default function HeroSlider({ slides }: { slides: HeroSlide[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = slides.length;

  useEffect(() => {
    if (count < 2 || paused) return;
    const timer = setInterval(() => setActive((n) => (n + 1) % count), 5500);
    return () => clearInterval(timer);
  }, [count, paused]);

  if (count === 0) return null;

  const go = (step: number) => setActive((n) => (n + step + count) % count);
  const current = slides[active];
  const arrow =
    "flex h-9 w-9 items-center justify-center rounded-full border border-white/50 text-white backdrop-blur hover:bg-white/20";

  return (
    <>
      {/* Foto latar yang berganti dengan efek pudar */}
      <div className="absolute inset-0" aria-hidden="true">
        {slides.map((s, i) => (
          <Image
            key={s.src}
            src={s.src}
            alt=""
            fill
            sizes="100vw"
            loading={i === 0 ? "eager" : "lazy"}
            className={`object-cover transition-opacity duration-1000 ${
              i === active ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-950/45 to-slate-950/15" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-slate-950/50 to-transparent" />
      </div>

      {/* Kontrol slider */}
      {count > 1 && (
        <div
          className="absolute bottom-20 right-4 z-10 flex items-center gap-3 sm:right-8"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <Link
            href={current.href}
            className="hidden max-w-[16rem] truncate text-sm font-medium text-white/90 underline-offset-4 hover:underline md:block"
          >
            {current.title} →
          </Link>
          <div className="flex items-center gap-1.5" role="tablist" aria-label="Pilih foto">
            {slides.map((s, i) => (
              <button
                key={s.src}
                type="button"
                role="tab"
                aria-selected={i === active}
                aria-label={`Foto ${i + 1}`}
                onClick={() => setActive(i)}
                className={`h-2 rounded-full transition-all ${
                  i === active ? "w-6 bg-white" : "w-2 bg-white/50 hover:bg-white/80"
                }`}
              />
            ))}
          </div>
          <button type="button" onClick={() => go(-1)} className={arrow} aria-label="Foto sebelumnya">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6" /></svg>
          </button>
          <button type="button" onClick={() => go(1)} className={arrow} aria-label="Foto berikutnya">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
          </button>
        </div>
      )}
    </>
  );
}
