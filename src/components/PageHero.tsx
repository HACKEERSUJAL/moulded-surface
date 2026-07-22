import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

type PageHeroProps = {
  title: string;
  currentPage?: string;
  image?: string;
};

const DEFAULT_HERO_IMAGE = "/images/page-hero.jpg";

export default function PageHero({
  title,
  currentPage,
  image = DEFAULT_HERO_IMAGE,
}: PageHeroProps) {
  const breadcrumbTitle = currentPage || title;

  return (
    <section
      className="
        relative isolate flex
        min-h-[280px] items-center justify-center
        overflow-hidden bg-zinc-950
        sm:min-h-[330px]
        lg:min-h-[410px]
      "
      aria-labelledby="page-hero-title"
    >
      {/* Common background image */}
      <img
        src={image}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/55" />

      {/* Optional subtle gradient for better readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/10 to-black/35" />

      {/* Hero content */}
      <div className="container-shell relative z-10 px-4 text-center">
        <h1
          id="page-hero-title"
          className="
            text-4xl font-bold leading-tight tracking-tight text-white
            drop-shadow-md
            sm:text-5xl
            lg:text-6xl
          "
        >
          {title}
        </h1>

        <nav
          aria-label="Breadcrumb"
          className="mt-5 flex items-center justify-center gap-2 text-base font-medium text-white sm:text-lg"
        >
          <Link
            to="/"
            className="transition-colors duration-200 hover:text-red-400"
          >
            Home
          </Link>

          <ChevronRight
            size={20}
            strokeWidth={2}
            className="text-white/80"
            aria-hidden="true"
          />

          <span className="text-white/90">{breadcrumbTitle}</span>
        </nav>
      </div>
    </section>
  );
}
