import { Link } from "react-router-dom";
import { Target, Eye, Radio, HeartHandshake, ShieldCheck, Lightbulb } from "lucide-react";
import { useTitle } from "../components/useTitle";
import { site } from "../data/site";

const reasons = [
  { icon: Radio, title: "RFID focus", text: "RFID is what we do. That keeps our advice practical and our range relevant." },
  { icon: ShieldCheck, title: "Honest recommendations", text: "We recommend what fits your use case, not simply what is most expensive." },
  { icon: Lightbulb, title: "Solution thinking", text: "We look at the whole system: tags, readers, antennas, printing and software." },
  { icon: HeartHandshake, title: "Long-term relationships", text: "We want repeat customers, so we stay available after delivery." },
];

export default function About() {
  useTitle("About Us", "Learn about Jass Technology, an RFID hardware supplier and technology solutions provider.");
  return (
    <>
      <section className="bg-navy-900 py-16 text-white">
        <div className="container-x max-w-4xl">
          <span className="eyebrow !text-accent">About Us</span>
          <h1 className="text-4xl font-extrabold !text-white sm:text-5xl">A specialist RFID supplier you can rely on</h1>
          <p className="mt-5 text-lg leading-relaxed text-slate-300">
            Jass Technology supplies RFID readers, handheld devices, tags, cards, antennas, printers and accessories, and helps businesses choose and deploy the right combination for their operations.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container-x max-w-4xl">
          <h2 className="section-title">Who we are</h2>
          <p className="mt-4 leading-relaxed text-slate-600">
            {site.name} is an RFID hardware supplier based in Imaduwa, Sri Lanka. We supply RFID readers, handheld readers, tags, cards, antennas, printers and accessories, and we help customers choose products that suit their use case.
          </p>
          <dl className="mt-6 grid gap-4 rounded-2xl bg-mist p-6 text-sm sm:grid-cols-2">
            <div><dt className="font-bold text-slate-700">Business</dt><dd className="mt-1 text-slate-600">{site.name}, RFID hardware supplier</dd></div>
            <div><dt className="font-bold text-slate-700">Location</dt><dd className="mt-1 text-slate-600">{site.address}</dd></div>
            <div><dt className="font-bold text-slate-700">Email</dt><dd className="mt-1"><a className="text-brand underline" href={`mailto:${site.email}`}>{site.email}</a></dd></div>
            <div><dt className="font-bold text-slate-700">Phone</dt><dd className="mt-1"><a className="text-brand underline" href={`tel:${site.phoneHref}`}>{site.phoneDisplay}</a></dd></div>
          </dl>
        </div>
      </section>

      <section className="pb-16">
        <div className="container-x grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 p-8">
            <Target className="text-brand" size={30} />
            <h2 className="mt-4 text-2xl font-extrabold">Our mission</h2>
            <p className="mt-2 leading-relaxed text-slate-600">To make dependable RFID technology accessible to businesses of every size, with clear advice and quality hardware.</p>
          </div>
          <div className="rounded-2xl border border-slate-200 p-8">
            <Eye className="text-brand" size={30} />
            <h2 className="mt-4 text-2xl font-extrabold">Our vision</h2>
            <p className="mt-2 leading-relaxed text-slate-600">To be the trusted first call for RFID products and solutions in our region.</p>
          </div>
        </div>
      </section>

      <section className="bg-mist py-16">
        <div className="container-x">
          <h2 className="section-title">Why choose Jass Technology?</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map(({ icon: I, title, text }) => (
              <div key={title} className="rounded-2xl bg-white p-6 shadow-sm">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand/10 text-brand"><I /></span>
                <h3 className="mt-4 font-bold">{title}</h3>
                <p className="mt-2 text-sm text-slate-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="section-title">RFID industry expertise</h2>
            <p className="mt-4 leading-relaxed text-slate-600">
              RFID works across low, high and ultra-high frequencies, and the right choice depends on read distance, tag placement, materials and environment. We help you weigh these factors so you buy what you need and avoid costly rework.
            </p>
            <ul className="mt-5 space-y-2 text-slate-700">
              <li>• LF, HF and UHF technologies</li>
              <li>• Fixed, desktop and handheld readers</li>
              <li>• Tag selection for different surfaces and materials</li>
              <li>• Label printing and encoding</li>
            </ul>
          </div>
          <div className="rounded-2xl bg-navy p-8 text-white">
            <h2 className="text-2xl font-extrabold !text-white">Our commitment to customers</h2>
            <p className="mt-3 leading-relaxed text-slate-300">
              We answer promptly, quote clearly, and tell you plainly when a product is not the right fit. If you have a project in mind, we would like to hear about it.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/quote" className="btn-primary">Request a Quote</Link>
              <Link to="/contact" className="btn-secondary">Contact Us</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
