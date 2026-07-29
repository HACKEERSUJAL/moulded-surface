import { ArrowRight, Award } from "lucide-react";
import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import PageHero from "../components/PageHero";
import SectionTitle from "../components/SectionTitle";
import { products } from "../data/site";
export default function Products() {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;

    const product = document.getElementById(hash.slice(1));
    if (!product) return;

    window.requestAnimationFrame(() => {
      product.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }, [hash]);

  return (
    <>
      <PageHero title="Products" image="/images/sparkle-series.png" />
      <section className="section-pad">
        <div className="container-shell">
          <SectionTitle
            eyebrow="Our product range"
            title="Select a character. We shape the solution."
            text="Every collection can be translated into counters, furniture, wall features, vanity units and custom decorative elements."
          />
          <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => (
              <article
                id={p.slug}
                className="card scroll-mt-24 overflow-hidden"
                key={p.title}
              >
                <img
                  src={p.image}
                  alt={p.title}
                  loading="lazy"
                  className="h-72 w-full object-cover"
                />
                <div className="p-6">
                  <h2 className="text-2xl">{p.title}</h2>
                  <p className="mt-3 leading-7 text-zinc-600">{p.text}</p>
                  <div className="mt-5 text-sm font-semibold text-brand-600">
                    Available for custom fabrication
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-white pb-16 sm:pb-20 lg:pb-24">
        <div className="container-shell">
          <div className="rounded-[2rem] border border-zinc-200 bg-zinc-50 px-6 py-10 sm:px-10 lg:px-14">
            <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto]">
              <div className="max-w-3xl">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
                  <Award size={24} />
                </div>
                <p className="eyebrow mt-6">Our promise</p>
                <h2 className="mt-4 font-display text-3xl leading-tight text-zinc-950 sm:text-4xl">
                  Surfaces that reflect quality, elegance and durability
                </h2>
                <p className="mt-5 text-base leading-8 text-zinc-600 sm:text-lg">
                  We are committed to delivering carefully manufactured
                  solid-surface solutions that improve the appearance,
                  functionality and long-term usability of every space.
                </p>
              </div>
              <Link
                to="/contact"
                className="btn-primary shrink-0 justify-center"
              >
                Get a free quote
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
