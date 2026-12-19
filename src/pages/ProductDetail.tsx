import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ChevronRight, GitCompare, Check, MessageCircle } from "lucide-react";
import { categorySlug, getProduct, priceLabel, products } from "../data/products";
import ProductMedia from "../components/ProductMedia";
import ProductCard from "../components/ProductCard";
import InquiryForm from "../components/InquiryForm";
import { useCompare } from "../context/CompareContext";
import { useTitle } from "../components/useTitle";
import { whatsappLink } from "../data/site";
import NotFound from "./NotFound";

export default function ProductDetail() {
  const { id = "" } = useParams();
  const p = getProduct(id);
  const [view, setView] = useState(0);
  const { toggle, has, full } = useCompare();
  useTitle(p ? p.name : "Product not found", p?.short);
  if (!p) return <NotFound />;

  const related = products.filter((x) => x.category === p.category && x.id !== p.id).concat(products.filter((x) => x.category !== p.category && x.frequency.some((f) => p.frequency.includes(f)))).slice(0, 3);
  const selected = has(p.id);

  return (
    <div className="container-x py-8">
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1 text-sm text-slate-500">
        <Link to="/" className="hover:text-brand">Home</Link><ChevronRight size={14} />
        <Link to="/products" className="hover:text-brand">Products</Link><ChevronRight size={14} />
        <Link to={`/products?category=${categorySlug(p.category)}`} className="hover:text-brand">{p.category}</Link><ChevronRight size={14} />
        <span className="font-medium text-navy">{p.name}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
            <ProductMedia p={p} view={view} label={`${p.name}, view ${view + 1}`} />
          </div>
          <div className={`mt-3 grid grid-cols-3 gap-3 ${p.images?.length === 1 ? "hidden" : ""}`}>
            {Array.from({ length: p.images?.length ? p.images.length : 3 }, (_, v) => v).map((v) => (
              <button key={v} onClick={() => setView(v)} aria-label={`Show view ${v + 1}`} aria-pressed={view === v}
                className={`aspect-[4/3] overflow-hidden rounded-xl border-2 transition-colors ${view === v ? "border-brand" : "border-transparent hover:border-slate-300"}`}>
                <ProductMedia p={p} view={v} label={`${p.name}, view ${v + 1}`} />
              </button>
            ))}
          </div>
          {!p.images?.length && <p className="mt-2 text-xs text-slate-500">Illustrative images. Ask us for manufacturer photos and datasheets.</p>}
        </div>

        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-bold uppercase tracking-wider text-brand">{p.brand}</span>
            {p.frequency.map((f) => <span key={f} className="chip">{f}</span>)}
          </div>
          <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">{p.name}</h1>
          <p className="mt-1 text-sm text-slate-500">Model: <span className="font-semibold text-slate-700">{p.model}</span></p>

          <div className="mt-5 flex items-baseline gap-3">
            <span className="text-3xl font-extrabold text-navy">{priceLabel(p)}</span>
            {p.demoPrice !== null && <span className="text-xs font-semibold text-amber-600">Demo price, not a real quotation</span>}
          </div>

          <p className="mt-5 leading-relaxed text-slate-600">{p.description}</p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#inquiry" className="btn-primary">Send an Inquiry</a>
            <Link to={`/quote?product=${p.id}`} className="btn-outline">Request a Quote</Link>
            <button onClick={() => toggle(p.id)} disabled={!selected && full} className="btn-outline disabled:opacity-40">
              {selected ? <Check size={16} /> : <GitCompare size={16} />} {selected ? "Added to compare" : "Compare"}
            </button>
            <a href={whatsappLink(`Hello Jass Technology, I'm interested in the ${p.name}.`)} target="_blank" rel="noreferrer" className="btn-outline">
              <MessageCircle size={16} /> WhatsApp
            </a>
          </div>

          <dl className="mt-8 grid gap-3 rounded-2xl bg-mist p-5 sm:grid-cols-2">
            <div><dt className="text-xs font-bold uppercase tracking-wider text-slate-500">Supported frequency</dt><dd className="mt-1 font-semibold">{p.frequency.join(", ")}</dd></div>
            <div><dt className="text-xs font-bold uppercase tracking-wider text-slate-500">Connectivity</dt><dd className="mt-1 font-semibold">{p.connectivity.join(", ")}</dd></div>
            <div className="sm:col-span-2"><dt className="text-xs font-bold uppercase tracking-wider text-slate-500">Read range</dt><dd className="mt-1 text-sm text-slate-700">{p.readRange}</dd></div>
          </dl>
        </div>
      </div>

      <div className="mt-14 grid gap-10 lg:grid-cols-3">
        <section className="lg:col-span-2">
          <h2 className="text-2xl font-extrabold">Technical specifications</h2>
          <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200">
            <table className="w-full text-sm">
              <tbody>
                {[
                  ...p.specs,
                  { label: "Compatibility", value: p.compatibility },
                ].map((s, i) => (
                  <tr key={s.label} className={i % 2 ? "bg-white" : "bg-mist/60"}>
                    <th scope="row" className="w-1/3 px-4 py-3 text-left font-semibold text-slate-700">{s.label}</th>
                    <td className="px-4 py-3 text-slate-600">{s.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-slate-500">
            Specifications are summarised. Always confirm exact figures against the manufacturer's current datasheet. We can supply it on request.
          </p>

          <h2 className="mt-10 text-2xl font-extrabold">Applications</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {p.applications.map((a) => <li key={a} className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700">{a}</li>)}
          </ul>
        </section>

        <section id="inquiry" className="scroll-mt-24 rounded-2xl border border-slate-200 p-6 shadow-sm">
          <h2 className="text-xl font-extrabold">Ask about this product</h2>
          <p className="mb-5 mt-1 text-sm text-slate-600">We usually reply within one business day.</p>
          <InquiryForm mode="product" defaultProduct={p.name} compact />
        </section>
      </div>

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="text-2xl font-extrabold">Related products</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => <ProductCard key={r.id} p={r} />)}
          </div>
        </section>
      )}
    </div>
  );
}
