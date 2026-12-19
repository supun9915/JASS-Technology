import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, GitCompare } from "lucide-react";
import Logo from "./Logo";
import { useCompare } from "../context/CompareContext";

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/products", label: "Products" },
  { to: "/about", label: "About Us" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { ids } = useCompare();
  const cls = ({ isActive }: { isActive: boolean }) =>
    `rounded-md px-3 py-2 text-sm font-semibold transition-colors ${
      isActive ? "text-brand" : "text-slate-700 hover:text-brand"
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur">
      <div className="container-x flex h-16 items-center justify-between">
        <Link to="/" aria-label="Jass Technology home" onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={cls}>
              {l.label}
            </NavLink>
          ))}
          {ids.length > 0 && (
            <Link to="/compare" className="ml-1 inline-flex items-center gap-1.5 rounded-md bg-mist px-3 py-2 text-sm font-semibold text-navy hover:bg-slate-200">
              <GitCompare size={16} /> Compare ({ids.length})
            </Link>
          )}
          <Link to="/quote" className="btn-primary ml-2 !py-2.5">
            Request a Quote
          </Link>
        </nav>

        <button
          className="rounded-md p-2 text-navy md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-slate-200 bg-white md:hidden" aria-label="Mobile">
          <div className="container-x flex flex-col gap-1 py-3">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.end} className={cls} onClick={() => setOpen(false)}>
                {l.label}
              </NavLink>
            ))}
            {ids.length > 0 && (
              <Link to="/compare" onClick={() => setOpen(false)} className="rounded-md px-3 py-2 text-sm font-semibold text-navy">
                Compare ({ids.length})
              </Link>
            )}
            <Link to="/quote" onClick={() => setOpen(false)} className="btn-primary mt-2">
              Request a Quote
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
