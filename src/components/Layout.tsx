import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Menu, Phone, X } from "lucide-react";
import { useState } from "react";
import { FaFacebookF, FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { Link, NavLink, Outlet } from "react-router-dom";
import { products } from "../data/site";
import FloatingActions from "./FloatingActions";
import PageLoader from "./PageLoader";
const links = [
  ["Home", "/"],
  ["About", "/about"],
  ["Products", "/products"],
  ["Applications", "/applications"],
  ["Contact Us", "/contact"],
];
export default function Layout() {
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-screen">
      <PageLoader />
      <header className="sticky top-0 z-50 border-b border-white/10 bg-zinc-950/95 text-white shadow-[0_8px_30px_rgba(0,0,0,0.18)] backdrop-blur-xl">
        <div className="container-shell flex h-[72px] items-center justify-between gap-5">
          <Link
            to="/"
            className="flex min-w-0 items-center gap-3"
            aria-label="Moulded Surface home"
          >
            <div className="grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-xl border border-white/15 bg-black shadow-lg">
              <img
                src="/images/logo-original.jpg"
                alt="Moulded Surface logo"
                className="h-full w-full object-cover object-center"
              />
            </div>
            <div className="min-w-0">
              <div className="truncate font-display text-base leading-none sm:text-lg">
                MOULDED SURFACE
              </div>
              <div className="mt-1 hidden text-[9px] uppercase tracking-[.24em] text-zinc-400 sm:block">
                Formed for excellence
              </div>
            </div>
          </Link>
          <nav
            className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] p-1 lg:flex"
            aria-label="Main navigation"
          >
            {links.map(([n, p]) => (
              <NavLink
                key={p}
                to={p}
                end={p === "/"}
                className={({ isActive }) =>
                  `rounded-full px-4 py-2 text-sm font-medium transition ${
                    isActive
                      ? "bg-white text-zinc-950 shadow-sm"
                      : "text-zinc-400 hover:bg-white/10 hover:text-white"
                  }`
                }
              >
                {n}
              </NavLink>
            ))}
          </nav>
          <div className="hidden lg:block">
            <Link to="/contact" className="btn-primary !rounded-full !px-5 !py-2.5">
              Get a Free Quote <ArrowRight size={16} />
            </Link>
          </div>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 transition hover:bg-white/10 lg:hidden"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        <AnimatePresence>
          {open && (
            <motion.div
              id="mobile-navigation"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="overflow-hidden border-t border-white/10 bg-zinc-950 lg:hidden"
            >
              <nav
                className="container-shell flex flex-col gap-1 py-4"
                aria-label="Mobile navigation"
              >
                {links.map(([n, p]) => (
                  <NavLink
                    key={p}
                    to={p}
                    end={p === "/"}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `rounded-xl px-4 py-3 text-sm font-medium transition ${
                        isActive
                          ? "bg-white/10 text-white"
                          : "text-zinc-300 hover:bg-white/5 hover:text-white"
                      }`
                    }
                  >
                    {n}
                  </NavLink>
                ))}
                <Link
                  to="/contact"
                  onClick={() => setOpen(false)}
                  className="btn-primary mt-3"
                >
                  Get a Free Quote <ArrowRight size={16} />
                </Link>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
      <main>
        <Outlet />
      </main>
      <footer className="bg-zinc-950 text-zinc-300">
        <div className="container-shell grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="font-display text-2xl text-white">
              Moulded Surface
            </div>
            <p className="mt-4 max-w-sm text-sm leading-6 text-zinc-400">
              Premium Corian® solid surface furniture and interior solutions
              crafted with precision, passion and performance.
            </p>
            <div className="mt-6 flex items-center gap-3" aria-label="Social media links">
              {[
                [FaInstagram, "Instagram", "https://www.instagram.com/"],
                [FaXTwitter, "X", "https://x.com/"],
                [FaFacebookF, "Facebook", "https://www.facebook.com/"],
              ].map(([Icon, label, href]) => {
                const SocialIcon = Icon as typeof FaInstagram;
                return (
                  <a
                    key={label as string}
                    href={href as string}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Follow Moulded Surface on ${label as string}`}
                    title={label as string}
                    className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 text-zinc-300 transition hover:-translate-y-1 hover:border-brand-500 hover:bg-brand-600 hover:text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
                  >
                    <SocialIcon size={17} aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>
          <div>
            <h3 className="font-sans text-sm font-bold uppercase tracking-wider text-white">
              Quick links
            </h3>
            <div className="mt-4 grid gap-2 text-sm">
              {links.map(([n, p]) => (
                <Link key={p} to={p} className="hover:text-white">
                  {n}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-sans text-sm font-bold uppercase tracking-wider text-white">
              Products
            </h3>
            <div className="mt-4 grid gap-2 text-sm">
              {products.map((product) => (
                <Link
                  key={product.slug}
                  to={`/products#${product.slug}`}
                  className="transition hover:text-white"
                >
                  {product.title}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-sans text-sm font-bold uppercase tracking-wider text-white">
              Contact Us
            </h3>
            <p className="mt-4 text-sm text-zinc-400">
              Ahmedabad, Gujarat, India
            </p>
            <a
              href="tel:+918155050441"
              className="mt-4 inline-flex items-center gap-2 text-white"
            >
              <Phone size={16} /> +91 81550 50441
            </a>
          </div>
        </div>
        <div className="border-t border-white/10 py-5 text-center text-xs text-zinc-500">
          © {new Date().getFullYear()} Moulded Surface. All rights reserved.
        </div>
      </footer>
      <FloatingActions />
    </div>
  );
}
