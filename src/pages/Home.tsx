import { Link } from "react-router-dom";
import {
  ArrowRight, ShoppingBag, Warehouse, Factory, HeartPulse, IdCard, Boxes, ShieldCheck, Radio, Wrench, Headphones, CheckCircle2,
} from "lucide-react";
import { categories, products } from "../data/products";
import { industries, benefits } from "../data/site";
import ProductCard from "../components/ProductCard";
import ProductImage from "../components/ProductImage";
import { useTitle } from "../components/useTitle";

const iconMap = { "shopping-bag": ShoppingBag, warehouse: Warehouse, factory: Factory, "heart-pulse": HeartPulse, "id-card": IdCard, boxes: Boxes };

const why = [
  { icon: Radio, title: "Every RFID frequency", text: "LF, HF and UHF hardware, so you are not forced into one technology." },
  { icon: ShieldCheck, title: "Trusted brands", text: "Equipment from established manufacturers, supplied with honest guidance." },
  { icon: Wrench, title: "Solutions, not just boxes", text: "We help select readers, tags and antennas that fit your site and goals." },
  { icon: Headphones, title: "Responsive support", text: "Talk to people who understand RFID before and after you buy." },
];

export default function Home() {
  useTitle("", "Jass Technology supplies RFID readers, handheld readers, tags, cards, antennas, printers and accessories, plus RFID solutions for businesses.");
  const best = products.filter((p) => p.featured).sort((a, b) => b.popularity - a.popularity).slice(0, 4);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy-900 text-white">
        <div className="absolute inset-0 opacity-60" aria-hidden="true"
          style={{ background: "radial-gradient(60% 80% at 80% 20%, rgba(37,99,235,.55), transparent 60%), radial-gradient(40% 60% at 10% 90%, rgba(6,182,212,.35), transparent 60%)" }} />
        <div className="absolute inset-0 opacity-[0.07]" aria-hidden="true"
          style={{ backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)", backgroundSize: "48px 48px" }} />
        <div className="container-x relative grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
          <div className="reveal">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold tracking-wide text-cyan-200">
              <Radio size={14} /> RFID hardware &amp; solutions
            </span>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.1] !text-white sm:text-5xl lg:text-6xl">
              Powering Businesses with <span className="text-accent">Smart RFID</span> Technology
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-300">
              Jass Technology supplies RFID readers, handheld devices, tags, cards, antennas and printers, and helps businesses turn them into faster, more accurate operations.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/products" className="btn-primary">Explore Products <ArrowRight size={16} /></Link>
              <Link to="/quote" className="btn-secondary">Request a Quote</Link>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-300">
              {["LF · HF · UHF", "Readers to printers", "Guidance before you buy"].map((t) => (
                <li key={t} className="flex items-center gap-2"><CheckCircle2 size={16} className="text-accent" />{t}</li>
              ))}
            </ul>
          </div>

          <div className="reveal relative mx-auto w-full max-w-lg" style={{ animationDelay: ".15s" }}>
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-brand/40 to-accent/30 blur-2xl" aria-hidden="true" />
            <div className="relative grid grid-cols-2 gap-4">
              <div className="col-span-2 aspect-[16/9] overflow-hidden rounded-2xl border border-white/15 shadow-2xl">
                <ProductImage category="RFID Readers" id="hero-reader" label="Fixed RFID reader illustration" />
              </div>
              <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-white/15 shadow-xl">
                <ProductImage category="RFID Handheld Readers" id="hero-handheld" view={1} label="Handheld RFID reader illustration" />
              </div>
              <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-white/15 shadow-xl">
                <ProductImage category="RFID Tags" id="hero-tag" view={2} label="RFID tag illustration" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20">
        <div className="container-x">
          <div className="max-w-2xl">
            <span className="eyebrow">Product categories</span>
            <h2 className="section-title">Everything you need to build an RFID system</h2>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((c) => {
              return (
                <Link key={c.slug} to={`/products?category=${c.slug}`}
                  className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl">
                  <div className="aspect-[16/10] overflow-hidden">
                    <div className="h-full w-full transition-transform duration-500 group-hover:scale-105">
                      <ProductImage category={c.name} id={`cat-${c.slug}`} label={c.name} />
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold">{c.name}</h3>
                    <p className="mt-1.5 text-sm text-slate-600">{c.blurb}</p>
                    <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand">
                      Browse {products.filter((p) => p.category === c.name).length} products
                      <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Best sellers */}
      <section className="bg-mist py-20">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <span className="eyebrow">Best-selling products</span>
              <h2 className="section-title">Popular with our customers</h2>
            </div>
            <Link to="/products" className="btn-outline">View all products <ArrowRight size={16} /></Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {best.map((p) => <ProductCard key={p.id} p={p} />)}
          </div>
          <p className="mt-6 text-xs text-slate-500">Prices marked "Demo price" are sample data. Contact us for real quotations.</p>
        </div>
      </section>

      {/* Why choose */}
      <section className="py-20">
        <div className="container-x">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">Why choose Jass Technology</span>
            <h2 className="section-title">A supplier that understands RFID</h2>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {why.map(({ icon: I, title, text }) => (
              <div key={title} className="rounded-2xl border border-slate-200 p-6 transition-shadow hover:shadow-lg">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand/10 text-brand"><I /></span>
                <h3 className="mt-4 text-lg font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="bg-navy py-20 text-white">
        <div className="container-x">
          <div className="max-w-2xl">
            <span className="eyebrow !text-accent">Industries we serve</span>
            <h2 className="section-title !text-white">RFID for the way your business works</h2>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((i) => {
              const I = iconMap[i.icon];
              return (
                <div key={i.title} className="rounded-2xl border border-white/10 bg-white/5 p-6 transition-colors hover:bg-white/10">
                  <I className="text-accent" />
                  <h3 className="mt-4 text-lg font-bold !text-white">{i.title}</h3>
                  <p className="mt-1.5 text-sm text-slate-300">{i.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="eyebrow">Customer benefits</span>
            <h2 className="section-title">What RFID changes for your team</h2>
            <p className="mt-4 text-slate-600">
              Tell us what you need to track and where. We will suggest a practical starting point and a path to grow.
            </p>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {benefits.map((b) => (
              <li key={b.title} className="rounded-xl bg-mist p-5">
                <CheckCircle2 className="text-brand" size={20} />
                <h3 className="mt-2 font-bold">{b.title}</h3>
                <p className="mt-1 text-sm text-slate-600">{b.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-20">
        <div className="container-x">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-navy to-brand px-8 py-14 text-center text-white sm:px-14">
            <div className="absolute -right-10 -top-10 h-56 w-56 rounded-full bg-accent/30 blur-3xl" aria-hidden="true" />
            <h2 className="relative text-3xl font-extrabold !text-white sm:text-4xl">Ready to put RFID to work?</h2>
            <p className="relative mx-auto mt-3 max-w-xl text-slate-200">Send us your requirements and we will recommend the right hardware and a clear quotation.</p>
            <div className="relative mt-7 flex flex-wrap justify-center gap-3">
              <Link to="/quote" className="btn bg-white text-navy hover:bg-slate-100">Request a Quote</Link>
              <Link to="/contact" className="btn-secondary">Contact Us</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
