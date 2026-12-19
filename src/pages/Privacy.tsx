import { Link } from "react-router-dom";
import { site } from "../data/site";
import { useTitle } from "../components/useTitle";

export default function Privacy() {
  useTitle("Privacy Policy", `How ${site.name} collects and uses the details you send through our contact and quote forms.`);
  return (
    <>
      <section className="bg-navy-900 py-14 text-white">
        <div className="container-x max-w-3xl">
          <span className="eyebrow !text-accent">Legal</span>
          <h1 className="text-4xl font-extrabold !text-white">Privacy Policy</h1>
          <p className="mt-3 text-slate-300">How we handle the information you send us through this website.</p>
        </div>
      </section>

      <div className="container-x max-w-3xl space-y-8 py-14 leading-relaxed text-slate-700">
        <section>
          <h2 className="text-xl font-extrabold">Who we are</h2>
          <p className="mt-2">
            This website is operated by {site.name}, an RFID hardware supplier at {site.address}. In this policy, "we" means {site.name}.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-extrabold">What we collect</h2>
          <p className="mt-2">When you use the Contact form, the Quote form or the product enquiry form, we collect what you type into it:</p>
          <ul className="mt-2 list-disc space-y-1 pl-6">
            <li>Name</li>
            <li>Company name (quote form, optional)</li>
            <li>Email address</li>
            <li>Phone number (optional)</li>
            <li>Country (quote form, optional)</li>
            <li>Product you are asking about, and quantity (quote form)</li>
            <li>Your message or requirements</li>
          </ul>
          <p className="mt-2">
            We do not ask for payment details, and this website does not take payments.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-extrabold">Why we collect it</h2>
          <p className="mt-2">
            Only to answer your enquiry: to reply to you, prepare a quotation and give product advice. We do not sell your details and we do not use them for unrelated marketing.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-extrabold">How the forms are processed</h2>
          <p className="mt-2">
            Form submissions are delivered to us by Formspree (formspree.io), a third-party form service, which passes them to our email. Formspree processes the data on our behalf under its own terms and privacy policy. A hidden anti-spam field is included in the forms to discard automated submissions.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-extrabold">Other services on this site</h2>
          <ul className="mt-2 list-disc space-y-1 pl-6">
            <li>Fonts are loaded from Google Fonts, and the Contact page shows an embedded Google Map. These services may receive your IP address and browser details when the page loads.</li>
            <li>The WhatsApp links open WhatsApp, which has its own privacy policy.</li>
            <li>The product comparison list is kept in your browser during your visit. We do not receive it.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-extrabold">How long we keep it</h2>
          <p className="mt-2">
            We keep enquiries for as long as needed to deal with your request and any follow-up, and delete them when you ask us to.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-extrabold">Access, correction and deletion</h2>
          <p className="mt-2">
            You can ask to see, correct or delete the information you sent us. Email{" "}
            <a className="font-semibold text-brand underline" href={`mailto:${site.email}?subject=Data%20request`}>{site.email}</a>{" "}
            or call <a className="font-semibold text-brand underline" href={`tel:${site.phoneHref}`}>{site.phoneDisplay}</a>, tell us the email address you used, and we will act on your request.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-extrabold">Changes</h2>
          <p className="mt-2">If we change how we handle your information, we will update this page.</p>
        </section>

        <p>
          Questions? <Link to="/contact" className="font-semibold text-brand underline">Contact us</Link>.
        </p>
      </div>
    </>
  );
}
