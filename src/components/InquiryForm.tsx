import { useState, type FormEvent } from "react";
import { CheckCircle2, Loader2, AlertCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { products } from "../data/products";
import { site, whatsappLink } from "../data/site";
import { submitInquiry, type Inquiry } from "../lib/api";

type Mode = "quote" | "contact" | "product";
type Errors = Partial<Record<string, string>>;

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function InquiryForm({
  mode,
  defaultProduct = "",
  compact = false,
}: {
  mode: Mode;
  defaultProduct?: string;
  compact?: boolean;
}) {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const full = mode === "quote";

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const v = (k: string) => String(fd.get(k) ?? "").trim();
    const err: Errors = {};
    if (v("name").length < 2) err.name = "Please enter your name.";
    if (!emailRe.test(v("email"))) err.email = "Enter a valid email address.";
    if (v("phone") && !/^[+\d][\d\s()-]{6,}$/.test(v("phone"))) err.phone = "Enter a valid phone number.";
    if (full && !v("product")) err.product = "Choose a product or select 'Other'.";
    if (full && (!/^\d+$/.test(v("quantity")) || Number(v("quantity")) < 1)) err.quantity = "Enter a quantity of 1 or more.";
    if (!full && v("message").length < 10) err.message = "Tell us a little more (at least 10 characters).";
    setErrors(err);
    if (Object.keys(err).length) return;

    setStatus("sending");
    try {
      const payload: Inquiry = {
        kind: mode,
        name: v("name"),
        company: v("company"),
        email: v("email"),
        phone: v("phone"),
        country: v("country"),
        product: v("product"),
        quantity: v("quantity"),
        message: v("message"),
        website: v("website"),
      };
      await submitInquiry(payload);
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div role="status" className="rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center">
        <CheckCircle2 className="mx-auto text-emerald-600" size={44} />
        <h3 className="mt-4 text-xl font-bold !text-emerald-900">Thank you. Your message has been sent.</h3>
        <p className="mt-2 text-sm text-emerald-800">
          Our team will get back to you at the email address you provided.
        </p>
        <button className="btn-outline mt-6" onClick={() => setStatus("idle")}>Send another message</button>
      </div>
    );
  }

  const Field = ({ id, label, error, children }: { id: string; label: string; error?: string; children: React.ReactNode }) => (
    <div>
      <label htmlFor={`${mode}-${id}`} className="label">{label}</label>
      {children}
      {error && <p className="mt-1 flex items-center gap-1 text-xs text-red-600"><AlertCircle size={12} />{error}</p>}
    </div>
  );
  const ic = (k: string) => `input ${errors[k] ? "!border-red-400" : ""}`;

  return (
    <form onSubmit={onSubmit} noValidate className="relative space-y-4" aria-busy={status === "sending"}>
      <div className={`grid gap-4 ${compact ? "" : "sm:grid-cols-2"}`}>
        <Field id="name" label="Full name *" error={errors.name}>
          <input id={`${mode}-name`} name="name" autoComplete="name" className={ic("name")} placeholder="Your name" />
        </Field>
        {full && (
          <Field id="company" label="Company name">
            <input id={`${mode}-company`} name="company" autoComplete="organization" className="input" placeholder="Company" />
          </Field>
        )}
        <Field id="email" label="Email address *" error={errors.email}>
          <input id={`${mode}-email`} name="email" type="email" autoComplete="email" className={ic("email")} placeholder="you@company.com" />
        </Field>
        <Field id="phone" label="Phone number" error={errors.phone}>
          <input id={`${mode}-phone`} name="phone" type="tel" autoComplete="tel" className={ic("phone")} placeholder="+94 ..." />
        </Field>
        {full && (
          <Field id="country" label="Country">
            <input id={`${mode}-country`} name="country" autoComplete="country-name" className="input" placeholder="Country" />
          </Field>
        )}
        {full && (
          <Field id="product" label="Product *" error={errors.product}>
            <select id={`${mode}-product`} name="product" defaultValue={defaultProduct} className={ic("product")}>
              <option value="">Select a product</option>
              {products.map((p) => (
                <option key={p.id} value={p.name}>{p.name}</option>
              ))}
              <option value="Other / not sure">Other / not sure</option>
            </select>
          </Field>
        )}
        {full && (
          <Field id="quantity" label="Required quantity *" error={errors.quantity}>
            <input id={`${mode}-quantity`} name="quantity" inputMode="numeric" className={ic("quantity")} placeholder="e.g. 10" />
          </Field>
        )}
      </div>

      {mode === "product" && <input type="hidden" name="product" value={defaultProduct} />}

      {/* Honeypot: hidden from people and assistive tech; bots tend to fill it in. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor={`${mode}-website`}>Leave this field empty</label>
        <input id={`${mode}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <Field id="message" label={full ? "Additional requirements" : "Message *"} error={errors.message}>
        <textarea id={`${mode}-message`} name="message" rows={compact ? 3 : 5} className={ic("message")} placeholder={full ? "Tell us about your use case, environment and timeline." : "How can we help?"} />
      </Field>

      {status === "error" && (
        <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
          Your message was not sent. Please try again, or contact us directly by email at{" "}
          <a className="font-semibold underline" href={`mailto:${site.email}`}>{site.email}</a> or on{" "}
          <a className="font-semibold underline" href={whatsappLink()} target="_blank" rel="noreferrer">WhatsApp</a>.
        </p>
      )}

      <p className="text-xs text-slate-600">
        We use the details you enter only to reply to your enquiry. See our <Link to="/privacy" className="font-semibold text-brand underline">Privacy Policy</Link>.
      </p>

      <button type="submit" disabled={status === "sending"} className="btn-primary w-full sm:w-auto">
        {status === "sending" ? <><Loader2 size={16} className="animate-spin" /> Sending…</> : full ? "Submit Quote Request" : "Send Message"}
      </button>
    </form>
  );
}
