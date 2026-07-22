import {
  ArrowRight,
  Check,
  Factory,
  PenTool,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";
import { Link } from "react-router-dom";
import SectionTitle from "../components/SectionTitle";
import { applications, benefits, industries, products } from "../data/site";
export default function Home() {
  return (
    <>
      <section className="relative min-h-[680px] overflow-hidden bg-black text-white">
        <img
          src="/images/hero-reception.png"
          alt="Premium curved solid surface reception counter"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-75"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/75 to-transparent" />
        <div className="container-shell relative flex min-h-[680px] items-center py-24">
          <div className="max-w-3xl">
            <p className="eyebrow">Premium solid surface manufacturing</p>
            <h1 className="text-4xl leading-[1.06] sm:text-6xl lg:text-7xl">
              Premium Corian® Solid Surface Furniture & Interior Solutions
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-zinc-200">
              Crafting elegant, seamless and durable solid surface products for
              modern residential, commercial, hospitality and healthcare spaces.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link to="/products" className="btn-primary">
                Explore Collection <ArrowRight size={17} />
              </Link>
              <Link to="/contact" className="btn-secondary">
                Get a Free Quote <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section className="section-pad">
        <div className="container-shell grid items-center gap-12 lg:grid-cols-[.9fr_1.1fr]">
          <img
            src="/images/about-vanity.png"
            alt="Solid surface vanity"
            className="h-full min-h-96 w-full rounded-3xl object-cover shadow-soft"
          />
          <div>
            <SectionTitle
              eyebrow="About us"
              title="Crafting Excellence in Every Surface"
              text="We manufacture high-quality Corian® and solid surface products that combine aesthetics, hygiene and functionality. Advanced fabrication and careful finishing allow us to deliver distinctive, made-to-measure solutions."
            />
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {benefits.map((x) => (
                <div
                  className="flex items-center gap-3 rounded-xl border border-zinc-200 p-4"
                  key={x}
                >
                  <Check className="text-brand-600" size={18} />
                  <span className="text-sm font-medium">{x}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="section-pad bg-zinc-50">
        <div className="container-shell">
          <SectionTitle
            center
            eyebrow="Product range"
            title="Premium Solid Surface Collections"
            text="A versatile palette of understated solids, mineral patterns, luminous textures and artistic custom forms."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((p) => (
              <Link
                to="/products"
                key={p.title}
                className="card overflow-hidden"
              >
                <img
                  src={p.image}
                  alt={p.title}
                  className="h-56 w-full object-cover"
                />
                <div className="p-5">
                  <h3 className="text-xl">{p.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-zinc-600">
                    {p.text}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="section-pad">
        <div className="container-shell">
          <SectionTitle
            center
            eyebrow="Applications"
            title="Elevating Spaces. Enhancing Experiences."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {applications.map((a) => (
              <div
                className="group relative overflow-hidden rounded-2xl"
                key={a.title}
              >
                <img
                  src={a.image}
                  alt={a.title}
                  className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
                <h3 className="absolute bottom-0 p-5 font-sans text-base font-semibold text-white">
                  {a.title}
                </h3>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link to="/applications" className="btn-primary">
              View all applications <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
      <section className="bg-zinc-950 text-white">
        <div className="container-shell grid gap-10 py-16 lg:grid-cols-[.8fr_1.2fr]">
          <SectionTitle
            eyebrow="Why Moulded Surface"
            title="Engineered for perfection. Designed for life."
            text="Reliable performance, seamless beauty and project support from first concept to final installation."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              "Customized Manufacturing",
              "Seamless Joint Technology",
              "Non-Porous & Hygienic",
              "Heat & Moisture Resistant",
              "Easy Maintenance",
              "Long-Lasting Durability",
            ].map((x) => (
              <div key={x} className="flex gap-3 border-b border-white/10 pb-4">
                <ShieldCheck className="shrink-0 text-brand-500" />
                <span>{x}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section-pad">
        <div className="container-shell">
          <SectionTitle
            center
            eyebrow="Our process"
            title="From Concept to Seamless Creation"
          />
          <div className="mt-14 grid gap-6 md:grid-cols-4">
            {[
              [
                Sparkles,
                "Consultation",
                "Understanding requirements, budget and vision.",
              ],
              [
                PenTool,
                "Design & Customization",
                "Tailored concepts matched to your space.",
              ],
              [
                Factory,
                "Precision Manufacturing",
                "Advanced machinery and skilled fabrication.",
              ],
              [
                Wrench,
                "Installation",
                "Professional fitting with a polished finish.",
              ],
            ].map(([Icon, t, d], i) => {
              const C = Icon as typeof Sparkles;
              return (
                <div className="card p-6" key={t as string}>
                  <div className="flex items-center justify-between">
                    <C className="text-brand-600" />
                    <span className="text-4xl font-display text-zinc-200">
                      0{i + 1}
                    </span>
                  </div>
                  <h3 className="mt-8 text-2xl">{t as string}</h3>
                  <p className="mt-3 text-sm leading-6 text-zinc-600">
                    {d as string}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      <section className="section-pad bg-zinc-50">
        <div className="container-shell">
          <SectionTitle
            center
            eyebrow="Industries we serve"
            title="Built for Every Industry. Crafted for Excellence."
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            {industries.map((x) => (
              <div
                className="card grid min-h-32 place-items-center p-5 text-center"
                key={x}
              >
                <span className="font-semibold">{x}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section-pad">
        <div className="container-shell">
          <div className="relative overflow-hidden rounded-3xl bg-zinc-950 p-8 text-white sm:p-12 lg:p-16">
            <img
              src="/images/cta-vanity.png"
              alt="Luxury vanity counter"
              className="absolute inset-y-0 right-0 hidden h-full w-1/2 object-cover opacity-65 lg:block"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/95 to-transparent" />
            <div className="relative max-w-xl">
              <p className="eyebrow">Start your project</p>
              <h2 className="text-4xl sm:text-5xl">
                Let’s Build Something Exceptional Together
              </h2>
              <p className="mt-5 leading-7 text-zinc-300">
                Our experts are ready to turn your ideas into durable, elegant
                and precisely manufactured solid-surface solutions.
              </p>
              <Link to="/contact" className="btn-primary mt-8">
                Contact us today <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
