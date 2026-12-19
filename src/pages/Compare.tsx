import { Link } from "react-router-dom";
import { X } from "lucide-react";
import { getProduct, priceLabel } from "../data/products";
import ProductMedia from "../components/ProductMedia";
import { useCompare } from "../context/CompareContext";
import { useTitle } from "../components/useTitle";

export default function Compare() {
  useTitle("Compare Products");
  const { ids, toggle, clear } = useCompare();
  const items = ids.map(getProduct).filter((p): p is NonNullable<typeof p> => !!p);

  if (items.length === 0) {
    return (
      <div className="container-x py-24 text-center">
        <h1 className="text-3xl font-extrabold">Nothing to compare yet</h1>
        <p className="mt-2 text-slate-600">Use the Compare button on product cards to add up to three products.</p>
        <Link to="/products" className="btn-primary mt-6">Browse products</Link>
      </div>
    );
  }

  const rows: { label: string; get: (p: (typeof items)[number]) => string }[] = [
    { label: "Brand", get: (p) => p.brand },
    { label: "Model", get: (p) => p.model },
    { label: "Category", get: (p) => p.category },
    { label: "Frequency", get: (p) => p.frequency.join(", ") },
    { label: "Read range", get: (p) => p.readRange },
    { label: "Connectivity", get: (p) => p.connectivity.join(", ") },
    { label: "Compatibility", get: (p) => p.compatibility },
    { label: "Applications", get: (p) => p.applications.join(", ") },
    { label: "Price", get: (p) => priceLabel(p) },
  ];

  return (
    <div className="container-x py-10">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-extrabold">Compare products</h1>
        <button onClick={clear} className="text-sm font-semibold text-brand hover:underline">Clear all</button>
      </div>
      <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200">
        <table className="min-w-[680px] w-full text-sm">
          <thead>
            <tr>
              <th className="w-40 bg-mist p-4" />
              {items.map((p) => (
                <th key={p.id} className="bg-mist p-4 text-left align-top">
                  <div className="relative">
                    <button onClick={() => toggle(p.id)} aria-label={`Remove ${p.name}`} className="absolute right-0 top-0 rounded-full bg-white p-1 text-slate-500 shadow hover:text-red-600"><X size={14} /></button>
                    <div className="aspect-[4/3] w-full overflow-hidden rounded-xl"><ProductMedia p={p} label={p.name} /></div>
                    <Link to={`/products/${p.id}`} className="mt-3 block font-bold text-navy hover:text-brand">{p.name}</Link>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={r.label} className={i % 2 ? "bg-mist/50" : ""}>
                <th scope="row" className="p-4 text-left font-semibold text-slate-700">{r.label}</th>
                {items.map((p) => <td key={p.id} className="p-4 align-top text-slate-600">{r.get(p)}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
