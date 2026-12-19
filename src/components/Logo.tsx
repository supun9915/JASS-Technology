export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg viewBox="0 0 64 64" className="h-9 w-9" aria-hidden="true">
        <rect width="64" height="64" rx="14" fill={light ? "#2563EB" : "#102A43"} />
        <path d="M34 20v18a8 8 0 0 1-16 0" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
        <path d="M40 16a14 14 0 0 1 10 10M40 8a22 22 0 0 1 16 16" fill="none" stroke="#06B6D4" strokeWidth="4" strokeLinecap="round" />
      </svg>
      <span className={`text-lg font-extrabold leading-none tracking-tight ${light ? "text-white" : "text-navy"}`}>
        Jass <span className="text-brand">Technology</span>
        <span className={`mt-0.5 block text-[10px] font-semibold uppercase tracking-[0.2em] ${light ? "text-slate-300" : "text-slate-500"}`}>
          RFID Solutions
        </span>
      </span>
    </span>
  );
}
