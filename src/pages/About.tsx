import {
  ArrowRight,
  Award,
  CheckCircle2,
  Clock3,
  Factory,
  Handshake,
  Layers3,
  Lightbulb,
  Phone,
  Ruler,
  ShieldCheck,
  Sparkles,
  UserRound,
  Wrench,
} from "lucide-react";
import { motion, type Variants } from "framer-motion";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import SectionTitle from "../components/SectionTitle";

/* -------------------------------------------------------------------------- */
/*                                Animations                                  */
/* -------------------------------------------------------------------------- */

const sectionReveal: Variants = {
  hidden: {
    opacity: 0.35,
    y: 28,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const cardGroup: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const cardReveal: Variants = {
  hidden: {
    opacity: 0,
    y: 18,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

/* -------------------------------------------------------------------------- */
/*                                   Data                                     */
/* -------------------------------------------------------------------------- */

const coreStrengths = [
  {
    title: "Premium Materials",
    description:
      "We work with carefully selected solid-surface materials designed to provide a refined finish, reliable performance and long-term durability.",
    icon: Layers3,
  },
  {
    title: "Custom Manufacturing",
    description:
      "Every counter, table, vanity and furniture element is fabricated according to the dimensions, function and visual style of your space.",
    icon: Ruler,
  },
  {
    title: "Skilled Craftsmanship",
    description:
      "Our experienced team combines advanced fabrication techniques with detailed hand-finishing to create clean edges, smooth curves and seamless joints.",
    icon: Wrench,
  },
  {
    title: "Complete Project Support",
    description:
      "From initial consultation and material selection to manufacturing and installation, we coordinate every stage of the project.",
    icon: Handshake,
  },
];

const values = [
  {
    number: "01",
    title: "Design-led thinking",
    description:
      "We consider aesthetics, ergonomics, dimensions, usability and long-term maintenance before manufacturing begins.",
    icon: Lightbulb,
  },
  {
    number: "02",
    title: "Precision fabrication",
    description:
      "Controlled manufacturing processes help us create accurate details, smooth curves, integrated surfaces and discreet joints.",
    icon: Factory,
  },
  {
    number: "03",
    title: "Quality-focused execution",
    description:
      "Every product is reviewed for finishing, alignment, stability and visual consistency before it reaches the project site.",
    icon: ShieldCheck,
  },
  {
    number: "04",
    title: "Reliable project delivery",
    description:
      "Clear communication, organized production and professional installation help keep projects moving efficiently.",
    icon: Clock3,
  },
];

const applications = [
  "Kitchen countertops and islands",
  "Reception counters and welcome desks",
  "Bathroom vanities and wash basin counters",
  "Dining and conference tables",
  "Office and hospital furniture",
  "Retail display counters",
  "Wall cladding and decorative panels",
  "Hotel and restaurant interiors",
  "TV units and custom storage",
  "Decorative articles, sculptures and idols",
];

const industries = [
  "Residential interiors",
  "Corporate offices",
  "Hotels and restaurants",
  "Hospitals and healthcare",
  "Retail stores and showrooms",
  "Educational institutes",
  "Luxury villas",
  "Architect and designer projects",
];

const processSteps = [
  {
    number: "01",
    title: "Consultation",
    description:
      "We understand your requirements, project scope, measurements, preferred finish and functional expectations.",
  },
  {
    number: "02",
    title: "Design & Planning",
    description:
      "Our team evaluates layouts, material options, technical details and fabrication possibilities before production.",
  },
  {
    number: "03",
    title: "Manufacturing",
    description:
      "The approved design is fabricated using modern machinery, skilled craftsmanship and controlled quality checks.",
  },
  {
    number: "04",
    title: "Installation",
    description:
      "Our installation team completes the final fitting, alignment, joint finishing and site handover.",
  },
];

const statistics = [
  {
    value: "100%",
    label: "Customized manufacturing",
  },
  {
    value: "End-to-End",
    label: "Project coordination",
  },
  {
    value: "Premium",
    label: "Material and finishing",
  },
  {
    value: "Multi-Sector",
    label: "Interior applications",
  },
];

const leadership = [
  {
    name: "Piyush Patel",
    initials: "PP",
    role: "Founder",
    phone: "+91 76220 08181",
    phoneLink: "+917622008181",
    description:
      "Leading Moulded Surface with a focus on premium manufacturing, product quality, innovative solid-surface applications and long-term customer relationships.",
  },
  {
    name: "Jignesh Shah",
    initials: "JS",
    role: "Co-founder",
    phone: "+91 81550 50441",
    phoneLink: "+918155050441",
    description:
      "Supporting client communication, business development, project coordination and the delivery of customized solid-surface solutions across multiple industries.",
  },
];

/* -------------------------------------------------------------------------- */
/*                                About Page                                  */
/* -------------------------------------------------------------------------- */

export default function About() {
  return (
    <>
      <PageHero title="About Us" image="/images/about-vanity.png" />

      {/* ------------------------------------------------------------------ */}
      {/* Introduction – Light                                               */}
      {/* ------------------------------------------------------------------ */}

      <section className="section-pad bg-white">
        <motion.div
          className="container-shell grid items-center gap-12 lg:grid-cols-2 lg:gap-16"
          variants={sectionReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.18 }}
        >
          <div>
            <SectionTitle
              eyebrow="About Moulded Surface"
              title="Crafting excellence in every surface"
              text="Moulded Surface specializes in manufacturing customized Corian® and premium solid-surface furniture for residential, commercial, hospitality, healthcare and retail environments."
            />

            <div className="mt-6 space-y-4 text-base leading-8 text-zinc-600">
              <p>
                We transform ideas into elegant and functional interior
                elements, including countertops, reception desks, vanity units,
                dining tables, office furniture, wall cladding, display counters
                and decorative products.
              </p>

              <p>
                Our work combines thoughtful design, precision manufacturing and
                skilled craftsmanship. Every project is developed around the
                client&apos;s space, measurements, functional requirements and
                preferred visual style.
              </p>

              <p>
                Whether the requirement is a single customized product or a
                complete project package, our team provides structured support
                from consultation and material selection through fabrication,
                installation and final handover.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/products" className="btn-primary">
                Explore products
                <ArrowRight size={17} />
              </Link>

              <Link to="/contact" className="btn-secondary">
                Discuss your project
              </Link>
            </div>
          </div>

          <div className="relative pb-7">
            <div className="overflow-hidden rounded-[2rem] bg-zinc-100">
              <img
                src="/images/about-vanity.png"
                alt="Premium solid-surface vanity manufactured by Moulded Surface"
                className="aspect-[4/3] h-full w-full object-cover"
                loading="lazy"
              />
            </div>

            <div className="absolute bottom-0 left-4 right-4 rounded-2xl border border-zinc-200 bg-white p-5 shadow-xl sm:left-auto sm:right-6 sm:max-w-xs">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-600">
                  <Sparkles size={21} />
                </div>

                <div>
                  <p className="font-display text-xl text-zinc-950">
                    Made for your space
                  </p>

                  <p className="mt-1 text-sm leading-6 text-zinc-600">
                    Customized dimensions, finishes, curves and applications.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* Statistics – Light Gray                                            */}
      {/* ------------------------------------------------------------------ */}

      <section className="border-y border-zinc-200 bg-zinc-50 py-10">
        <motion.div
          className="container-shell grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
          variants={cardGroup}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {statistics.map((item) => (
            <motion.div
              key={item.label}
              variants={cardReveal}
              whileHover={{ y: -5 }}
              className="rounded-3xl border border-zinc-200 bg-white px-6 py-7 text-center shadow-sm"
            >
              <p className="font-display text-3xl text-brand-600">
                {item.value}
              </p>

              <p className="mt-2 text-sm font-medium text-zinc-600">
                {item.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* Core Strengths – Dark                                              */}
      {/* ------------------------------------------------------------------ */}

      <section className="section-pad overflow-hidden bg-zinc-950 text-white">
        <motion.div
          className="container-shell"
          variants={sectionReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          <div className="max-w-3xl">
            <p className="eyebrow text-brand-400">What defines our work</p>

            <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">
              Built with precision. Finished with purpose.
            </h2>

            <p className="mt-5 max-w-2xl text-base leading-8 text-zinc-400 sm:text-lg">
              Our approach brings together reliable materials, practical design
              thinking, careful manufacturing and professional execution.
            </p>
          </div>

          <motion.div
            className="mt-12 grid gap-5 md:grid-cols-2"
            variants={cardGroup}
          >
            {coreStrengths.map((item) => {
              const Icon = item.icon;

              return (
                <motion.article
                  key={item.title}
                  variants={cardReveal}
                  whileHover={{ y: -6 }}
                  className="group rounded-3xl border border-white/10 bg-white/[0.04] p-7 transition duration-300 hover:border-brand-500/50 hover:bg-white/[0.07]"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-600 text-white">
                    <Icon size={22} />
                  </div>

                  <h3 className="mt-6 font-display text-2xl">{item.title}</h3>

                  <p className="mt-3 leading-7 text-zinc-400">
                    {item.description}
                  </p>
                </motion.article>
              );
            })}
          </motion.div>
        </motion.div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* Applications – Light                                               */}
      {/* ------------------------------------------------------------------ */}

      <section className="section-pad bg-white">
        <motion.div
          className="container-shell grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16"
          variants={sectionReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          <div className="relative overflow-hidden rounded-[2rem] bg-zinc-100">
            <img
              src="/images/about-workshop.png"
              alt="Solid-surface manufacturing and craftsmanship"
              className="aspect-[4/3] h-full w-full object-cover"
              loading="lazy"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/5 to-transparent" />

            <div className="absolute bottom-0 left-0 right-0 p-6 text-white sm:p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-300">
                Precision manufacturing
              </p>

              <p className="mt-2 font-display text-2xl">
                Detailed fabrication for seamless results
              </p>
            </div>
          </div>

          <div>
            <SectionTitle
              eyebrow="What we manufacture"
              title="Customized solutions for modern interiors"
              text="Our solid-surface products can be adapted for multiple spaces, industries and design requirements."
            />

            <div className="mt-8 grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {applications.map((application) => (
                <div
                  key={application}
                  className="flex items-start gap-3 border-b border-zinc-200 pb-4"
                >
                  <CheckCircle2
                    size={20}
                    className="mt-0.5 shrink-0 text-brand-600"
                  />

                  <span className="font-medium leading-6 text-zinc-700">
                    {application}
                  </span>
                </div>
              ))}
            </div>

            <Link to="/applications" className="btn-primary mt-9">
              View all applications
              <ArrowRight size={17} />
            </Link>
          </div>
        </motion.div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* Working Principles – Dark                                          */}
      {/* ------------------------------------------------------------------ */}

      <section className="section-pad bg-zinc-950 text-white">
        <motion.div
          className="container-shell"
          variants={sectionReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <p className="eyebrow text-brand-400">Our working principles</p>

              <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">
                Quality at every stage of the project
              </h2>

              <p className="mt-5 text-base leading-8 text-zinc-400">
                A successful solid-surface project depends on more than material
                selection. It requires careful planning, accurate fabrication,
                controlled finishing and proper installation.
              </p>
            </div>

            <motion.div
              className="grid gap-px overflow-hidden rounded-3xl bg-white/10 sm:grid-cols-2"
              variants={cardGroup}
            >
              {values.map((item) => {
                const Icon = item.icon;

                return (
                  <motion.article
                    key={item.number}
                    variants={cardReveal}
                    className="bg-zinc-950 p-7 transition-colors duration-300 hover:bg-zinc-900 sm:p-8"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-display text-4xl text-brand-500">
                        {item.number}
                      </span>

                      <Icon size={24} className="text-zinc-500" />
                    </div>

                    <h3 className="mt-8 font-display text-2xl">{item.title}</h3>

                    <p className="mt-3 leading-7 text-zinc-400">
                      {item.description}
                    </p>
                  </motion.article>
                );
              })}
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* Process – Light                                                    */}
      {/* ------------------------------------------------------------------ */}

      <section className="section-pad bg-zinc-50">
        <motion.div
          className="container-shell"
          variants={sectionReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          <div className="mx-auto max-w-3xl text-center">
            <SectionTitle
              center
              eyebrow="Our process"
              title="From concept to seamless installation"
              text="A structured workflow helps us maintain design clarity, manufacturing accuracy and consistent project execution."
            />
          </div>

          <motion.div
            className="relative mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4"
            variants={cardGroup}
          >
            {processSteps.map((step) => (
              <motion.article
                key={step.number}
                variants={cardReveal}
                whileHover={{ y: -6 }}
                className="relative overflow-hidden rounded-3xl border border-zinc-200 bg-white p-7 shadow-sm transition-shadow hover:shadow-xl"
              >
                <div className="absolute inset-x-0 top-0 h-1 bg-brand-600" />

                <span className="font-display text-5xl text-zinc-200">
                  {step.number}
                </span>

                <h3 className="mt-5 font-display text-2xl text-zinc-950">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-zinc-600">
                  {step.description}
                </p>
              </motion.article>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* Industries – Dark                                                  */}
      {/* ------------------------------------------------------------------ */}

      <section className="section-pad bg-zinc-950 text-white">
        <motion.div
          className="container-shell grid items-center gap-12 lg:grid-cols-2 lg:gap-16"
          variants={sectionReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          <div>
            <p className="eyebrow text-brand-400">Industries we serve</p>

            <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">
              Built for different spaces. Crafted to one standard.
            </h2>

            <p className="mt-5 max-w-xl text-base leading-8 text-zinc-400">
              Our custom manufacturing capabilities allow us to support
              architects, designers, contractors, business owners and homeowners
              across multiple project categories.
            </p>

            <motion.div
              className="mt-8 grid gap-3 sm:grid-cols-2"
              variants={cardGroup}
            >
              {industries.map((industry) => (
                <motion.div
                  key={industry}
                  variants={cardReveal}
                  whileHover={{ x: 4 }}
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-4"
                >
                  <CheckCircle2 size={18} className="shrink-0 text-brand-500" />

                  <span className="text-sm font-medium text-zinc-200">
                    {industry}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </div>

          <div className="overflow-hidden rounded-[2rem]">
            <img
              src="/images/about-installation.png"
              alt="Professional solid-surface installation in a premium interior"
              className="aspect-[4/3] h-full w-full object-cover"
              loading="lazy"
            />
          </div>
        </motion.div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* Leadership – Light Gray                                            */}
      {/* ------------------------------------------------------------------ */}

      <section className="section-pad overflow-hidden bg-zinc-50">
        <motion.div
          className="container-shell"
          variants={sectionReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          <div className="mx-auto max-w-3xl text-center">
            <SectionTitle
              center
              eyebrow="Our leadership"
              title="The vision behind Moulded Surface"
              text="Our leadership team combines manufacturing knowledge, customer understanding and a commitment to delivering dependable solid-surface solutions."
            />
          </div>

          <motion.div
            className="mx-auto mt-14 grid max-w-5xl gap-6 md:grid-cols-2"
            variants={cardGroup}
          >
            {leadership.map((person) => (
              <motion.article
                key={person.name}
                variants={cardReveal}
                whileHover={{ y: -7 }}
                className="group overflow-hidden rounded-[2rem] border border-zinc-200 bg-white shadow-sm transition-shadow duration-300 hover:shadow-xl"
              >
                {/* Decorative leadership background */}
                <div className="relative flex min-h-[260px] items-center justify-center overflow-hidden bg-zinc-950">
                  <img
                    src="/images/leadership-background.png"
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 h-full w-full object-cover opacity-40 transition duration-700 group-hover:scale-105"
                    loading="lazy"
                  />

                  <div className="absolute inset-0 bg-gradient-to-br from-black/90 via-black/65 to-brand-950/65" />

                  <div className="relative z-10 flex flex-col items-center px-6 text-center">
                    <div className="flex h-24 w-24 items-center justify-center rounded-full border border-white/20 bg-white/10 font-display text-4xl text-white shadow-2xl backdrop-blur-sm">
                      {person.initials}
                    </div>

                    <p className="mt-5 text-xs font-semibold uppercase tracking-[0.24em] text-brand-300">
                      {person.role}
                    </p>

                    <h3 className="mt-2 font-display text-3xl text-white">
                      {person.name}
                    </h3>
                  </div>
                </div>

                {/* Leadership details */}
                <div className="p-6 sm:p-8">
                  <p className="leading-7 text-zinc-600">
                    {person.description}
                  </p>

                  <a
                    href={`tel:${person.phoneLink}`}
                    aria-label={`Call ${person.name} at ${person.phone}`}
                    className="group/phone mt-6 flex items-center justify-between rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-4 transition duration-300 hover:border-brand-500 hover:bg-brand-50"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-600 text-white">
                        <Phone size={19} />
                      </div>

                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-500">
                          Contact
                        </p>

                        <p className="mt-1 font-semibold text-zinc-950">
                          {person.phone}
                        </p>
                      </div>
                    </div>

                    <ArrowRight
                      size={18}
                      className="text-zinc-400 transition-transform duration-300 group-hover/phone:translate-x-1 group-hover/phone:text-brand-600"
                    />
                  </a>
                </div>
              </motion.article>
            ))}
          </motion.div>

          {/* Leadership CTA */}
          <motion.div
            variants={cardReveal}
            className="mx-auto mt-8 flex max-w-5xl flex-col items-start justify-between gap-6 rounded-3xl bg-zinc-950 px-6 py-8 text-white sm:px-8 lg:flex-row lg:items-center"
          >
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-600 text-white">
                <UserRound size={23} />
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-400">
                  Start a conversation
                </p>

                <h3 className="mt-3 font-display text-2xl sm:text-3xl">
                  Discuss your project with our leadership team
                </h3>

                <p className="mt-2 max-w-2xl leading-7 text-zinc-400">
                  Connect with us for customized counters, furniture, wall
                  cladding, vanities, hospitality interiors and other
                  solid-surface requirements.
                </p>
              </div>
            </div>

            <Link to="/contact" className="btn-primary shrink-0 justify-center">
              Send an inquiry
              <ArrowRight size={17} />
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* Promise – White                                                    */}
      {/* ------------------------------------------------------------------ */}

      <section className="section-pad bg-white">
        <motion.div
          className="container-shell"
          variants={sectionReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="rounded-[2rem] border border-zinc-200 bg-zinc-50 px-6 py-12 sm:px-10 lg:px-14">
            <div className="grid items-center gap-10 lg:grid-cols-[1fr_auto]">
              <div className="max-w-3xl">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
                  <Award size={24} />
                </div>

                <p className="eyebrow mt-6">Our promise</p>

                <h2 className="mt-4 font-display text-4xl leading-tight text-zinc-950 sm:text-5xl">
                  Surfaces that reflect quality, elegance and durability
                </h2>

                <p className="mt-5 text-base leading-8 text-zinc-600 sm:text-lg">
                  We are committed to delivering carefully manufactured
                  solid-surface solutions that improve the appearance,
                  functionality and long-term usability of every space.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                <Link to="/contact" className="btn-primary justify-center">
                  Get a free quote
                  <ArrowRight size={17} />
                </Link>

                <Link to="/products" className="btn-secondary justify-center">
                  Explore collections
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </section>
    </>
  );
}
