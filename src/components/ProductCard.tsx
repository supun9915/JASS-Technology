import { Link } from "react-router-dom";
import { ArrowRight, GitCompare, Check } from "lucide-react";
import { priceLabel, type Product } from "../data/products";
import ProductMedia from "./ProductMedia";
import { useCompare } from "../context/CompareContext";

export default function ProductCard({ p }: { p: Product }) {
  const { toggle, has, full } = useCompare();
  const selected = has(p.id);
  const quote = p.demoPrice === null;

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <Link to={`/products/${p.id}`} className="relative block aspect-[4/3] overflow-hidden" aria-label={`View ${p.name}`}>
        <div className="h-full w-full transition-transform duration-500 group-hover:scale-105">
          <ProductMedia p={p} label={p.name} />
        </div>
        <div className="absolute left-3 top-3 flex gap-1.5">
          {p.frequency.map((f) => (
            <span key={f} className="rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-bold text-navy">
              {f}
            </span>
          ))}
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="text-xs font-semibold uppercase tracking-wider text-brand">{p.brand}</div>
        <h3 className="mt-1 text-base font-bold leading-snug">
          <Link to={`/products/${p.id}`} className="hover:text-brand">{p.name}</Link>
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{p.short}</p>

        <div className="mt-4 flex items-end justify-between">
          <div>
            <div className={`font-extrabold text-navy ${quote ? "whitespace-nowrap text-base" : "text-lg"}`}>{priceLabel(p)}</div>
            {!quote && <div className="text-[11px] font-medium text-amber-600">Demo price</div>}
          </div>
          <button
            type="button"
            onClick={() => toggle(p.id)}
            disabled={!selected && full}
            aria-pressed={selected}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${
              selected ? "border-brand bg-brand/10 text-brand" : "border-slate-300 text-slate-600 hover:border-brand hover:text-brand"
            }`}
          >
            {selected ? <Check size={14} /> : <GitCompare size={14} />} Compare
          </button>
        </div>

        <Link to={`/products/${p.id}`} className="btn-primary mt-4 w-full">
          View Details <ArrowRight size={16} />
        </Link>
      </div>
    </article>
  );
}
