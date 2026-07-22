import { ArrowRight, Menu, Phone, X } from "lucide-react";
import { useState } from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
const links = [
  ["Home", "/"],
  ["About", "/about"],
  ["Products", "/products"],
  ["Applications", "/applications"],
  ["Contact", "/contact"],
];
export default function Layout() {
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-black/95 text-white backdrop-blur">
        <div className="container-shell flex h-20 items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center overflow-hidden rounded-md border border-white/15 bg-black">
              <img
                src="/images/logo-original.jpg"
                alt="Moulded Surface logo"
                className="h-full w-full object-cover object-center"
              />
            </div>
            <div>
              <div className="font-display text-lg leading-none">
                MOULDED SURFACE
              </div>
              <div className="mt-1 text-[10px] uppercase tracking-[.22em] text-zinc-400">
                Formed for excellence
              </div>
            </div>
          </Link>
          <nav className="hidden items-center gap-7 lg:flex">
            {links.map(([n, p]) => (
              <NavLink
                key={p}
                to={p}
                className={({ isActive }) =>
                  `text-sm transition hover:text-white ${isActive ? "text-white" : "text-zinc-400"}`
                }
              >
                {n}
              </NavLink>
            ))}
          </nav>
          <div className="hidden lg:block">
            <Link to="/contact" className="btn-primary">
              Get a Free Quote <ArrowRight size={16} />
            </Link>
          </div>
          <button
            aria-label="Open menu"
            className="rounded-md p-2 lg:hidden"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
        {open && (
          <div className="border-t border-white/10 bg-black px-4 py-5 lg:hidden">
            <div className="container-shell flex flex-col gap-4">
              {links.map(([n, p]) => (
                <NavLink
                  key={p}
                  to={p}
                  onClick={() => setOpen(false)}
                  className="text-zinc-200"
                >
                  {n}
                </NavLink>
              ))}
              <Link to="/contact" className="btn-primary mt-2">
                Get a Free Quote
              </Link>
            </div>
          </div>
        )}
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
              Solutions
            </h3>
            <div className="mt-4 grid gap-2 text-sm">
              <span>Corian Furniture</span>
              <span>Reception Counters</span>
              <span>Kitchen Countertops</span>
              <span>Wall Cladding</span>
              <span>Custom Fabrication</span>
            </div>
          </div>
          <div>
            <h3 className="font-sans text-sm font-bold uppercase tracking-wider text-white">
              Get in touch
            </h3>
            <p className="mt-4 text-sm text-zinc-400">
              Ahmedabad, Gujarat, India
            </p>
            <a
              href="tel:+919876543210"
              className="mt-4 inline-flex items-center gap-2 text-white"
            >
              <Phone size={16} /> +91 98765 43210
            </a>
          </div>
        </div>
        <div className="border-t border-white/10 py-5 text-center text-xs text-zinc-500">
          © {new Date().getFullYear()} Moulded Surface. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
