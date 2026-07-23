import PageHero from "../components/PageHero";
import SectionTitle from "../components/SectionTitle";
import { products } from "../data/site";
export default function Products() {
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
              <article className="card overflow-hidden" key={p.title}>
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
    </>
  );
}
