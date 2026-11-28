// Gambar pengganti sederhana saat sebuah mobil belum punya foto.
export default function CarPlaceholder({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex items-center justify-center bg-gradient-to-br from-slate-200 to-slate-300 ${className}`}
    >
      <svg viewBox="0 0 120 60" className="w-1/2 max-w-40 text-slate-400" fill="currentColor" aria-hidden="true">
        <path d="M10 42 L20 26 Q24 19 32 19 H80 Q88 19 94 25 L108 36 Q113 38 113 43 V47 H10 Z" />
        <circle cx="32" cy="47" r="9" className="text-slate-300" fill="currentColor" stroke="white" strokeWidth="3" />
        <circle cx="90" cy="47" r="9" className="text-slate-300" fill="currentColor" stroke="white" strokeWidth="3" />
      </svg>
      <span className="sr-only">Belum ada foto</span>
    </div>
  );
}
