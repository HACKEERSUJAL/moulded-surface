import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Factory,
  PenTool,
  Quote,
  ShieldCheck,
  Sparkles,
  Star,
  Wrench,
} from "lucide-react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import SectionTitle from "../components/SectionTitle";
import { applications, benefits, industries, products } from "../data/site";

const heroSlides = [
  {
    image: "/images/slider-2.png",
    alt: "Luxury kitchen with a seamless moulded solid-surface island",
  },
  {
    image: "/images/slider-3.png",
    alt: "Premium interior featuring custom moulded surface craftsmanship",
  },
  {
    image: "/images/slider-4.png",
    alt: "Modern interior with elegant solid-surface detailing",
  },
];

const testimonials = [
  {
    name: "Rakesh Mehta",
    role: "Architect",
    quote:
      "The finishing quality and attention to detail were excellent. The custom reception counter became the highlight of the entire office.",
  },
  {
    name: "Priya Shah",
    role: "Homeowner",
    quote:
      "The team guided us through every material and design decision. Our seamless kitchen surface looks beautiful and is very easy to maintain.",
  },
  {
    name: "Amit Patel",
    role: "Business Owner",
    quote:
      "From measurement to installation, the process was professional and well managed. The result feels premium, durable and made for our space.",
  },
  {
    name: "Neha Desai",
    role: "Interior Designer",
    quote:
      "Moulded Surface is dependable for custom fabrication. Their precision, material knowledge and execution support make complex designs achievable.",
  },
];

const reveal: Variants = {
  hidden: { y: 24 },
  visible: {
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const itemReveal: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

function AnimatedCounter({ value, label }: { value: number; label: string }) {
  const counterRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(counterRef, { once: true, margin: "-60px" });
  const reduceMotion = useReducedMotion();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    if (reduceMotion) return;

    let frameId = 0;
    let startTime: number | undefined;
    const duration = 1300;

    const updateCount = (time: number) => {
      startTime ??= time;
      const progress = Math.min((time - startTime) / duration, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(value * easedProgress));

      if (progress < 1) frameId = window.requestAnimationFrame(updateCount);
    };

    frameId = window.requestAnimationFrame(updateCount);
    return () => window.cancelAnimationFrame(frameId);
  }, [isInView, reduceMotion, value]);

  return (
    <motion.div
      ref={counterRef}
      variants={itemReveal}
      className="rounded-2xl border border-zinc-200 bg-white px-4 py-6 text-center shadow-sm"
    >
      <motion.div
        initial={{ opacity: 0.3, scale: 0.75 }}
        animate={isInView ? { opacity: 1, scale: 1 } : undefined}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="font-display text-4xl font-bold text-brand-600 sm:text-5xl"
      >
        {reduceMotion && isInView ? value : count}
      </motion.div>
      <p className="mt-2 text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500">
        {label}
      </p>
      <motion.div
        className="mx-auto mt-4 h-0.5 bg-brand-500"
        initial={{ width: 0 }}
        animate={isInView ? { width: 36 } : undefined}
        transition={{ duration: 0.6, delay: 0.15 }}
      />
    </motion.div>
  );
}

function TestimonialsSection() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % testimonials.length);
    }, 5500);

    return () => window.clearInterval(timer);
  }, []);

  const showPrevious = () => {
    setActive((current) =>
      current === 0 ? testimonials.length - 1 : current - 1,
    );
  };

  const showNext = () => {
    setActive((current) => (current + 1) % testimonials.length);
  };

  return (
    <section className="section-pad bg-zinc-950 text-white">
      <motion.div
        className="container-shell"
        variants={reveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <SectionTitle
          center
          inverted
          eyebrow="Client experiences"
          title="Trusted for Quality. Remembered for Craftsmanship."
          text="What clients and design professionals say about working with Moulded Surface."
        />

        <div className="mx-auto mt-12 max-w-4xl">
          <div className="relative min-h-[330px] overflow-hidden rounded-3xl border border-white/10 bg-white/[0.06] p-7 shadow-2xl backdrop-blur sm:min-h-[300px] sm:p-10">
            <Quote
              className="absolute right-8 top-7 text-brand-500/30"
              size={64}
            />
            <AnimatePresence mode="wait">
              <motion.figure
                key={active}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="relative"
                aria-live="polite"
              >
                <div
                  className="flex gap-1 text-brand-500"
                  aria-label="5 out of 5 stars"
                >
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} size={18} fill="currentColor" />
                  ))}
                </div>
                <blockquote className="mt-6 max-w-3xl font-display text-xl leading-9 text-zinc-100 sm:text-2xl sm:leading-10">
                  “{testimonials[active].quote}”
                </blockquote>
                <figcaption className="mt-7">
                  <p className="text-lg font-bold">
                    {testimonials[active].name}
                  </p>
                  <p className="mt-1 text-sm text-zinc-400">
                    {testimonials[active].role}
                  </p>
                </figcaption>
              </motion.figure>
            </AnimatePresence>

            <div className="absolute bottom-7 right-7 flex gap-2 sm:bottom-9 sm:right-9">
              <button
                type="button"
                onClick={showPrevious}
                className="grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/5 transition hover:border-brand-500 hover:bg-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-500"
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                type="button"
                onClick={showNext}
                className="grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/5 transition hover:border-brand-500 hover:bg-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-500"
                aria-label="Next testimonial"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

          <div className="mt-6 flex justify-center gap-2">
            {testimonials.map((testimonial, index) => (
              <button
                key={testimonial.name}
                type="button"
                onClick={() => setActive(index)}
                className={`h-2 rounded-full transition-all ${
                  index === active ? "w-8 bg-brand-500" : "w-2 bg-white/25"
                }`}
                aria-label={`Show testimonial ${index + 1}`}
                aria-current={index === active ? "true" : undefined}
              />
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export default function Home() {
  const [activeHeroSlide, setActiveHeroSlide] = useState(0);

  useEffect(() => {
    if (heroSlides.length <= 1) return;

    const timer = window.setInterval(() => {
      setActiveHeroSlide((current) => (current + 1) % heroSlides.length);
    }, 3500);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <>
      <section className="relative aspect-[1884/834] min-h-[220px] w-full overflow-hidden bg-black">
        <AnimatePresence initial={false}>
          <motion.img
            key={heroSlides[activeHeroSlide].image}
            src={heroSlides[activeHeroSlide].image}
            alt={heroSlides[activeHeroSlide].alt}
            loading="eager"
            initial={{ opacity: 0, scale: 1.04, x: 35 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 1.02, x: -35 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 h-full w-full object-contain object-center"
          />
        </AnimatePresence>
      </section>
      <section className="bg-white pb-16 pt-8 sm:pb-20 sm:pt-10 lg:pb-24 lg:pt-12">
        <motion.div
          className="container-shell grid items-center gap-12 lg:grid-cols-[.9fr_1.1fr]"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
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
            <motion.div
              className="mt-8 grid gap-3 sm:grid-cols-2"
              variants={stagger}
            >
              {benefits.map((x) => (
                <motion.div
                  className="flex items-center gap-3 rounded-xl border border-zinc-200 p-4"
                  key={x}
                  variants={itemReveal}
                  whileHover={{ x: 4 }}
                >
                  <Check className="text-brand-600" size={18} />
                  <span className="text-sm font-medium">{x}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </section>
      <section className="section-pad bg-zinc-50">
        <motion.div
          className="container-shell"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          <SectionTitle
            center
            eyebrow="Product range"
            title="Premium Solid Surface Collections"
            text="A versatile palette of understated solids, mineral patterns, luminous textures and artistic custom forms."
          />
          <motion.div
            className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
            variants={stagger}
          >
            {products.map((p) => (
              <motion.div
                key={p.title}
                variants={itemReveal}
                whileHover={{ y: -6 }}
              >
                <Link to="/products" className="card block overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                    className="h-56 w-full object-cover"
                  />
                  <div className="p-5">
                    <h3 className="text-xl">{p.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-zinc-600">
                      {p.text}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>
      <section className="section-pad">
        <motion.div
          className="container-shell"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          <SectionTitle
            center
            eyebrow="Applications"
            title="Elevating Spaces. Enhancing Experiences."
          />
          <motion.div
            className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5"
            variants={stagger}
          >
            {applications.map((a) => (
              <motion.div
                className="group relative overflow-hidden rounded-2xl"
                key={a.title}
                variants={itemReveal}
                whileHover={{ y: -6 }}
              >
                <img
                  src={a.image}
                  alt={a.title}
                  loading="lazy"
                  className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
                <h3 className="absolute bottom-0 p-5 font-sans text-base font-semibold text-white">
                  {a.title}
                </h3>
              </motion.div>
            ))}
          </motion.div>
          <div className="mt-10 text-center">
            <Link to="/applications" className="btn-primary">
              View all applications <ArrowRight size={17} />
            </Link>
          </div>
        </motion.div>
      </section>
      <section className="bg-zinc-950 text-white">
        <motion.div
          className="container-shell grid gap-10 py-16 lg:grid-cols-[.8fr_1.2fr]"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <SectionTitle
            inverted
            eyebrow="Why Moulded Surface"
            title="Engineered for perfection. Designed for life."
            text="Reliable performance, seamless beauty and project support from first concept to final installation."
          />
          <motion.div className="grid gap-4 sm:grid-cols-2" variants={stagger}>
            {[
              "Customized Manufacturing",
              "Seamless Joint Technology",
              "Non-Porous & Hygienic",
              "Heat & Moisture Resistant",
              "Easy Maintenance",
              "Long-Lasting Durability",
            ].map((x) => (
              <motion.div
                key={x}
                className="flex gap-3 border-b border-white/10 pb-4"
                variants={itemReveal}
              >
                <ShieldCheck className="shrink-0 text-brand-500" />
                <span>{x}</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>
      <section className="section-pad bg-white">
        <motion.div
          className="container-shell"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="grid items-center gap-8 rounded-3xl border border-zinc-200 bg-zinc-50 p-6 shadow-sm sm:p-8 lg:grid-cols-[0.7fr_1.3fr] lg:p-10">
            <div>
              <p className="eyebrow">At a glance</p>
              <h2 className="text-3xl leading-tight sm:text-4xl">
                One expert partner. Many surface possibilities.
              </h2>
              <p className="mt-4 max-w-md leading-7 text-zinc-600">
                Explore a complete range of materials and made-to-measure
                solutions for residential and commercial spaces.
              </p>
            </div>
            <motion.div
              className="grid grid-cols-2 gap-3 sm:gap-4"
              variants={stagger}
            >
              <AnimatedCounter value={products.length} label="Collections" />
              <AnimatedCounter
                value={applications.length}
                label="Applications"
              />
              <AnimatedCounter value={industries.length} label="Industries" />
              <AnimatedCounter value={benefits.length} label="Advantages" />
            </motion.div>
          </div>
        </motion.div>
      </section>
      <section className="section-pad">
        <motion.div
          className="container-shell"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          <SectionTitle
            center
            eyebrow="Our process"
            title="From Concept to Seamless Creation"
          />
          <motion.div
            className="mt-14 grid gap-6 md:grid-cols-4"
            variants={stagger}
          >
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
                <motion.div
                  className="card p-6"
                  key={t as string}
                  variants={itemReveal}
                  whileHover={{ y: -6 }}
                >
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
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>
      </section>
      <section className="section-pad bg-zinc-50">
        <motion.div
          className="container-shell"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          <SectionTitle
            center
            eyebrow="Industries we serve"
            title="Built for Every Industry. Crafted for Excellence."
          />
          <motion.div
            className="mt-12 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5"
            variants={stagger}
          >
            {industries.map((x) => (
              <motion.div
                className="card grid min-h-32 place-items-center p-5 text-center"
                key={x}
                variants={itemReveal}
                whileHover={{ y: -5 }}
              >
                <span className="font-semibold">{x}</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>
      <TestimonialsSection />
      <section className="section-pad">
        <motion.div
          className="container-shell"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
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
        </motion.div>
      </section>
    </>
  );
}
