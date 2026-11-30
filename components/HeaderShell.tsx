"use client";

import { usePathname } from "next/navigation";

// Di beranda header transparan menumpuk di atas hero; di halaman lain putih dan menempel di atas.
export default function HeaderShell({ children }: { children: React.ReactNode }) {
  const onHero = usePathname() === "/";
  return (
    <header
      data-hero={onHero ? "true" : "false"}
      className={
        onHero
          ? "absolute inset-x-0 top-0 z-30"
          : "sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur"
      }
    >
      {children}
    </header>
  );
}
