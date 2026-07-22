import PageHero from "../components/PageHero";
import SectionTitle from "../components/SectionTitle";
import { benefits } from "../data/site";
import { CheckCircle2 } from "lucide-react";
export default function About() {
  return (
    <>
      <PageHero title="About" image="/images/about-vanity.png" />
      <section className="section-pad">
        <div className="container-shell grid gap-12 lg:grid-cols-2">
          <SectionTitle
            eyebrow="Our story"
            title="Surfaces formed around your vision"
            text="Moulded Surface specialises in custom Corian® furniture, counters, cladding, vanities and decorative elements. Each project is carefully planned, fabricated and installed to achieve a clean visual result and reliable day-to-day performance."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {benefits.map((x) => (
              <div className="card flex gap-3 p-5" key={x}>
                <CheckCircle2 className="shrink-0 text-brand-600" />
                <span className="font-medium">{x}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section-pad bg-zinc-950 text-white">
        <div className="container-shell grid gap-10 lg:grid-cols-3">
          <div>
            <p className="text-5xl font-display">01</p>
            <h3 className="mt-4 text-2xl">Design-led thinking</h3>
            <p className="mt-3 text-zinc-400">
              Proportions, ergonomics, finish and maintainability are considered
              together.
            </p>
          </div>
          <div>
            <p className="text-5xl font-display">02</p>
            <h3 className="mt-4 text-2xl">Controlled fabrication</h3>
            <p className="mt-3 text-zinc-400">
              Precision processes create smooth curves, discreet joints and
              accurate details.
            </p>
          </div>
          <div>
            <p className="text-5xl font-display">03</p>
            <h3 className="mt-4 text-2xl">Complete support</h3>
            <p className="mt-3 text-zinc-400">
              We coordinate from consultation and measurement through
              manufacturing and installation.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
