import { Link } from "react-router-dom";
import { useTitle } from "../components/useTitle";

export default function NotFound() {
  useTitle("Page not found");
  return (
    <div className="container-x py-28 text-center">
      <p className="text-sm font-bold uppercase tracking-widest text-brand">404</p>
      <h1 className="mt-2 text-4xl font-extrabold">We couldn't find that page</h1>
      <p className="mt-3 text-slate-600">The link may be old, or the product may no longer be listed.</p>
      <div className="mt-8 flex justify-center gap-3">
        <Link to="/" className="btn-primary">Go home</Link>
        <Link to="/products" className="btn-outline">Browse products</Link>
      </div>
    </div>
  );
}
