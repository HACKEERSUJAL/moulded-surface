import PageHero from "../components/PageHero";
import { Mail, MapPin, Phone } from "lucide-react";
import { FormEvent, useState } from "react";
export default function Contact() {
  const [sent, setSent] = useState(false);
  function submit(e: FormEvent) {
    e.preventDefault();
    setSent(true);
  }
  return (
    <>
      <PageHero title="Contact Us" image="/images/reception-counter.png" />
      <section className="section-pad">
        <div className="container-shell grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <h2 className="text-4xl">Let’s discuss your project</h2>
            <p className="mt-5 leading-7 text-zinc-600">
              Use the form for a quotation or product enquiry. Replace the
              sample contact details below with your actual business
              information.
            </p>
            <div className="mt-8 space-y-5">
              <div className="flex gap-3">
                <Phone className="text-brand-600" />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex gap-3">
                <Mail className="text-brand-600" />
                <span>info@mouldedsurface.com</span>
              </div>
              <div className="flex gap-3">
                <MapPin className="text-brand-600" />
                <span>Ahmedabad, Gujarat, India</span>
              </div>
            </div>
          </div>
          <form onSubmit={submit} className="card grid gap-5 p-6 sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="text-sm font-medium">
                Name
                <input
                  required
                  className="mt-2 w-full rounded-lg border border-zinc-300 px-4 py-3 outline-none focus:border-brand-500"
                />
              </label>
              <label className="text-sm font-medium">
                Phone
                <input
                  required
                  type="tel"
                  className="mt-2 w-full rounded-lg border border-zinc-300 px-4 py-3 outline-none focus:border-brand-500"
                />
              </label>
            </div>
            <label className="text-sm font-medium">
              Email
              <input
                required
                type="email"
                className="mt-2 w-full rounded-lg border border-zinc-300 px-4 py-3 outline-none focus:border-brand-500"
              />
            </label>
            <label className="text-sm font-medium">
              Project type
              <select className="mt-2 w-full rounded-lg border border-zinc-300 px-4 py-3 outline-none focus:border-brand-500">
                <option>Kitchen countertop</option>
                <option>Reception counter</option>
                <option>Furniture</option>
                <option>Wall cladding</option>
                <option>Other custom project</option>
              </select>
            </label>
            <label className="text-sm font-medium">
              Project details
              <textarea
                required
                rows={5}
                className="mt-2 w-full rounded-lg border border-zinc-300 px-4 py-3 outline-none focus:border-brand-500"
              />
            </label>
            <button className="btn-primary w-fit" type="submit">
              Request quotation
            </button>
            {sent && (
              <p className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
                Demo form submitted. Connect this form to your backend, email
                service or CRM.
              </p>
            )}
          </form>
        </div>
      </section>
    </>
  );
}
