import PageHero from "../components/PageHero";
import SectionTitle from "../components/SectionTitle";
import { applications } from "../data/site";
export default function Applications() {
  return (
    <>
      <PageHero title="Applications" image="/images/hotel-interior.png" />
      <section className="section-pad">
        <div className="container-shell">
          <SectionTitle
            eyebrow="Where we work"
            title="Purpose-built for performance and visual consistency"
            text="Solid surfaces offer a smooth, repairable and hygienic platform for both practical and decorative applications."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {applications.map((a, i) => (
              <article
                className="group overflow-hidden rounded-2xl bg-zinc-950 text-white"
                key={a.title}
              >
                <div className="overflow-hidden">
                  <img
                    src={a.image}
                    alt={a.title}
                    loading="lazy"
                    className="h-72 w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <span className="text-xs font-bold uppercase tracking-widest text-brand-500">
                    Application {String(i + 1).padStart(2, "0")}
                  </span>
                  <h2 className="mt-2 text-2xl">{a.title}</h2>
                  <p className="mt-3 text-sm leading-6 text-zinc-400">
                    Custom dimensions, coordinated details and finish options
                    can be developed for your project.
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
