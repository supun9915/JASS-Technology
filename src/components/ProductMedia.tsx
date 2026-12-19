import type { Product } from "../data/products";
import ProductImage from "./ProductImage";

/** Resolve a photo path from products.ts (e.g. "images/products/c72.jpg") against the deploy base URL. */
export const photoUrl = (src: string) =>
  /^(https?:)?\/\//.test(src) ? src : `${import.meta.env.BASE_URL}${src.replace(/^\/+/, "")}`;

/** Shows the product's real photo (if `images` is set) or falls back to the vector illustration. */
export default function ProductMedia({ p, view = 0, label }: { p: Product; view?: number; label?: string }) {
  const imgs = p.images;
  if (imgs && imgs.length > 0) {
    return (
      <img
        src={photoUrl(imgs[view % imgs.length])}
        alt={label ?? ""}
        loading="lazy"
        className="h-full w-full bg-white object-contain"
      />
    );
  }
  return <ProductImage category={p.category} id={p.id} view={view} label={label} />;
}
