import { useSearchParams } from "react-router-dom";
import { ClipboardCheck, Clock, ShieldCheck } from "lucide-react";
import InquiryForm from "../components/InquiryForm";
import { getProduct } from "../data/products";
import { useTitle } from "../components/useTitle";

export default function Quote() {
  useTitle("Request a Quote", "Request a quotation for RFID readers, tags, cards, antennas, printers and accessories from Jass Technology.");
  const [sp] = useSearchParams();
  const preset = getProduct(sp.get("product") ?? "")?.name ?? "";

  return (
    <>
      <section className="bg-navy-900 py-14 text-white">
        <div className="container-x">
          <span className="eyebrow !text-accent">Quotation</span>
          <h1 className="text-4xl font-extrabold !text-white">Request a Quote</h1>
          <p className="mt-3 max-w-2xl text-slate-300">Tell us what you need and we will come back with a clear quotation and, where useful, a recommended setup.</p>
        </div>
      </section>

      <div className="container-x grid gap-10 py-14 lg:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 p-6 shadow-sm sm:p-8 lg:col-span-2">
          <InquiryForm mode="quote" defaultProduct={preset} />
        </div>
        <aside className="space-y-5">
          {[
            { icon: ClipboardCheck, t: "Share your requirements", d: "Product, quantity and your use case help us quote accurately." },
            { icon: Clock, t: "Fast response", d: "We aim to reply within one business day." },
            { icon: ShieldCheck, t: "No obligation", d: "Quotations are free. Ask as many questions as you like." },
          ].map(({ icon: I, t, d }) => (
            <div key={t} className="flex gap-4 rounded-2xl bg-mist p-5">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white text-brand"><I size={20} /></span>
              <div><h2 className="font-bold">{t}</h2><p className="mt-1 text-sm text-slate-600">{d}</p></div>
            </div>
          ))}
        </aside>
      </div>
    </>
  );
}
