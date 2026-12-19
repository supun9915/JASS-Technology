import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { brands, categories, products, type Frequency } from "../data/products";
import ProductCard from "../components/ProductCard";
import { useTitle } from "../components/useTitle";

const freqs: Frequency[] = ["LF", "HF", "UHF"];
const sorts = [
  { v: "popular", l: "Most popular" },
  { v: "price-asc", l: "Price: low to high" },
  { v: "price-desc", l: "Price: high to low" },
  { v: "name", l: "Name A–Z" },
];

export default function Products() {
  useTitle("RFID Products", "Browse RFID readers, handheld readers, tags, cards, antennas, printers and accessories from Jass Technology.");
  const [sp, setSp] = useSearchParams();
  const [showFilters, setShowFilters] = useState(false);
  const q = sp.get("q") ?? "";
  const cat = sp.get("category") ?? "";
  const brand = sp.get("brand") ?? "";
  const freq = sp.get("freq") ?? "";
  const maxPrice = sp.get("max") ?? "";
  const sort = sp.get("sort") ?? "popular";

  const set = (k: string, v: string) => {
    const n = new URLSearchParams(sp);
    if (v) n.set(k, v); else n.delete(k);
    setSp(n, { replace: true });
  };

  const list = useMemo(() => {
    const term = q.trim().toLowerCase();
    let out = products.filter((p) => {
      if (cat && categories.find((c) => c.slug === cat)?.name !== p.category) return false;
      if (brand && p.brand !== brand) return false;
      if (freq && !p.frequency.includes(freq as Frequency)) return false;
      if (maxPrice && (p.demoPrice === null || p.demoPrice > Number(maxPrice))) return false;
      if (term && !`${p.name} ${p.brand} ${p.model} ${p.short} ${p.category}`.toLowerCase().includes(term)) return false;
      return true;
    });
    out = [...out].sort((a, b) => {
      if (sort === "price-asc") return (a.demoPrice ?? Infinity) - (b.demoPrice ?? Infinity);
      if (sort === "price-desc") return (b.demoPrice ?? -1) - (a.demoPrice ?? -1);
      if (sort === "name") return a.name.localeCompare(b.name);
      return b.popularity - a.popularity;
    });
    return out;
  }, [q, cat, brand, freq, maxPrice, sort]);

  const active = [q, cat, brand, freq, maxPrice].filter(Boolean).length;

  return (
    <>
      <section className="bg-navy-900 py-14 text-white">
        <div className="container-x">
          <span className="eyebrow !text-accent">Catalog</span>
          <h1 className="text-4xl font-extrabold !text-white">RFID Products</h1>
          <p className="mt-3 max-w-2xl text-slate-300">Readers, tags, cards, antennas, printers and accessories. Not sure what you need? Send us your requirements and we will recommend a setup.</p>
        </div>
      </section>

      <div className="container-x grid gap-8 py-10 lg:grid-cols-[260px_1fr]">
        <button
          type="button"
          onClick={() => setShowFilters((v) => !v)}
          aria-expanded={showFilters}
          className="btn-outline lg:hidden"
        >
          <SlidersHorizontal size={16} /> {showFilters ? "Hide filters" : `Filters${active ? ` (${active})` : ""}`}
        </button>
        <aside className={`space-y-6 lg:sticky lg:top-24 lg:block lg:self-start ${showFilters ? "block" : "hidden"}`} aria-label="Filters">
          <div>
            <label htmlFor="search" className="label">Search</label>
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input id="search" className="input !pl-9" placeholder="Reader, tag, Zebra…" value={q} onChange={(e) => set("q", e.target.value)} />
            </div>
          </div>

          <div>
            <h2 className="label !text-base">Category</h2>
            <div className="space-y-1">
              {[{ slug: "", name: "All categories" }, ...categories].map((c) => (
                <button key={c.slug} onClick={() => set("category", c.slug)}
                  className={`block w-full rounded-lg px-3 py-2 text-left text-sm transition-colors ${cat === c.slug ? "bg-brand text-white" : "text-slate-700 hover:bg-mist"}`}>
                  {c.name}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="brand" className="label">Brand</label>
            <select id="brand" className="input" value={brand} onChange={(e) => set("brand", e.target.value)}>
              <option value="">All brands</option>
              {brands.map((b) => <option key={b}>{b}</option>)}
            </select>
          </div>

          <div>
            <label htmlFor="freq" className="label">Frequency</label>
            <select id="freq" className="input" value={freq} onChange={(e) => set("freq", e.target.value)}>
              <option value="">All (LF / HF / UHF)</option>
              {freqs.map((f) => <option key={f}>{f}</option>)}
            </select>
          </div>

          <div>
            <label htmlFor="max" className="label">Max demo price</label>
            <select id="max" className="input" value={maxPrice} onChange={(e) => set("max", e.target.value)}>
              <option value="">Any</option>
              <option value="1">Up to $1</option>
              <option value="10">Up to $10</option>
              <option value="100">Up to $100</option>
              <option value="500">Up to $500</option>
              <option value="1000">Up to $1,000</option>
            </select>
            <p className="mt-1 text-xs text-slate-500">Price filter hides "Request a Quote" items.</p>
          </div>

          {active > 0 && (
            <button onClick={() => setSp({}, { replace: true })} className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline">
              <X size={14} /> Clear all filters
            </button>
          )}
        </aside>

        <section aria-live="polite">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <p className="flex items-center gap-2 text-sm text-slate-600"><SlidersHorizontal size={16} /> {list.length} product{list.length === 1 ? "" : "s"}</p>
            <div className="flex items-center gap-2">
              <label htmlFor="sort" className="text-sm text-slate-600">Sort by</label>
              <select id="sort" className="input !w-auto" value={sort} onChange={(e) => set("sort", e.target.value)}>
                {sorts.map((s) => <option key={s.v} value={s.v}>{s.l}</option>)}
              </select>
            </div>
          </div>

          {list.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 p-12 text-center">
              <p className="font-semibold text-navy">No products match your filters.</p>
              <p className="mt-1 text-sm text-slate-600">Try clearing some filters, or tell us what you are looking for.</p>
              <button className="btn-outline mt-5" onClick={() => setSp({}, { replace: true })}>Clear filters</button>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {list.map((p) => <ProductCard key={p.id} p={p} />)}
            </div>
          )}
          <p className="mt-8 text-xs text-slate-500">Illustrations are representative. Prices marked "Demo price" are sample data; contact us for a real quotation.</p>
        </section>
      </div>
    </>
  );
}
