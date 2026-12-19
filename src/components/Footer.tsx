import { Link } from "react-router-dom";
import { Mail, MapPin, Phone, MessageCircle, Clock } from "lucide-react";
import Logo from "./Logo";
import { site, whatsappLink } from "../data/site";
import { categories } from "../data/products";

export default function Footer() {
  return (
    <footer className="bg-navy-900 text-slate-300">
      <div className="container-x grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo light />
          <p className="mt-4 text-sm leading-relaxed text-slate-400">
            RFID hardware supplier and technology solutions provider. Readers, tags, cards, antennas, printers and the expertise to put them to work.
          </p>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">Products</h3>
          <ul className="space-y-2 text-sm">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link className="hover:text-accent" to={`/products?category=${c.slug}`}>
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">Company</h3>
          <ul className="space-y-2 text-sm">
            <li><Link className="hover:text-accent" to="/about">About Us</Link></li>
            <li><Link className="hover:text-accent" to="/contact">Contact</Link></li>
            <li><Link className="hover:text-accent" to="/quote">Request a Quote</Link></li>
            <li><Link className="hover:text-accent" to="/compare">Compare Products</Link></li>
            <li><Link className="hover:text-accent" to="/privacy">Privacy Policy</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">Get in touch</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-2.5"><MapPin size={16} className="mt-0.5 shrink-0 text-accent" />{site.address}</li>
            <li className="flex gap-2.5"><Phone size={16} className="mt-0.5 shrink-0 text-accent" /><a className="hover:text-accent" href={`tel:${site.phoneHref}`}>{site.phoneDisplay}</a></li>
            <li className="flex gap-2.5"><Mail size={16} className="mt-0.5 shrink-0 text-accent" /><a className="hover:text-accent" href={`mailto:${site.email}`}>{site.email}</a></li>
            <li className="flex gap-2.5"><Clock size={16} className="mt-0.5 shrink-0 text-accent" />{site.hours}</li>
            <li className="flex gap-2.5"><MessageCircle size={16} className="mt-0.5 shrink-0 text-accent" /><a className="hover:text-accent" href={whatsappLink()} target="_blank" rel="noreferrer">Chat on WhatsApp</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-2 py-5 text-xs text-slate-400 sm:flex-row sm:justify-between">
          <span>© {new Date().getFullYear()} {site.name}. All rights reserved.</span>
          <span>Product names and brands belong to their respective owners. Prices shown are demo data.</span>
        </div>
      </div>
    </footer>
  );
}
