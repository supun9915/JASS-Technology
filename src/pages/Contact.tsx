import { Mail, MapPin, Phone, MessageCircle, Clock } from "lucide-react";
import { site, whatsappLink } from "../data/site";
import InquiryForm from "../components/InquiryForm";
import { useTitle } from "../components/useTitle";

export default function Contact() {
  useTitle("Contact Us", "Contact Jass Technology for RFID products, quotations and technical advice.");
  const map = `https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`;
  const items = [
    { icon: MapPin, label: "Address", value: site.address },
    { icon: Phone, label: "Phone", value: site.phoneDisplay, href: `tel:${site.phoneHref}` },
    { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
    { icon: Clock, label: "Hours", value: site.hours },
  ];
  return (
    <>
      <section className="bg-navy-900 py-14 text-white">
        <div className="container-x">
          <span className="eyebrow !text-accent">Contact</span>
          <h1 className="text-4xl font-extrabold !text-white">Let's talk about your RFID project</h1>
          <p className="mt-3 max-w-2xl text-slate-300">Questions, quotations or technical advice: send us a message or reach us directly.</p>
        </div>
      </section>

      <div className="container-x grid gap-10 py-14 lg:grid-cols-5">
        <div className="space-y-6 lg:col-span-2">
          <ul className="space-y-5">
            {items.map(({ icon: I, label, value, href }) => (
              <li key={label} className="flex gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand/10 text-brand"><I size={20} /></span>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500">{label}</div>
                  {href ? <a href={href} className="font-semibold text-navy hover:text-brand">{value}</a> : <div className="font-semibold text-navy">{value}</div>}
                </div>
              </li>
            ))}
          </ul>
          <a href={whatsappLink()} target="_blank" rel="noreferrer" className="btn w-full bg-[#25D366] text-white hover:brightness-95">
            <MessageCircle size={18} /> Chat on WhatsApp
          </a>
          <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-slate-200">
            <iframe title="Jass Technology location map" src={map} className="h-full w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 p-6 shadow-sm sm:p-8 lg:col-span-3">
          <h2 className="text-2xl font-extrabold">Send us a message</h2>
          <p className="mb-6 mt-1 text-sm text-slate-600">We usually reply within one business day.</p>
          <InquiryForm mode="contact" />
        </div>
      </div>
    </>
  );
}
