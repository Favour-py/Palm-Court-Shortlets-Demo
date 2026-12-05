import { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/apartments", label: "Apartments" },
  { to: "/contact", label: "Location & Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const linkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors hover:text-indigo-500 focus-visible:text-indigo-500 ${
      isActive ? "text-indigo-500" : "text-slate-700"
    }`;

  return (
    <header
      className={`sticky top-0 z-50 bg-white transition-shadow ${
        scrolled ? "shadow-md" : "shadow-sm"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <span className="font-display text-xl font-bold text-slate-800 leading-tight">
            Palm Court
            <span className="block text-xs font-sans font-medium text-indigo-500 tracking-widest uppercase leading-none">
              Shortlets · Abuja
            </span>
          </span>
        </Link>

        {/* Demo badge */}
        <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-700 text-xs font-semibold border border-indigo-300 shrink-0">
          Demo website
        </span>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6" aria-label="Main navigation">
          {navLinks.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === "/"} className={linkClass}>
              {l.label}
            </NavLink>
          ))}
          <NavLink
            to="/apartments"
            className="ml-2 px-4 py-2 rounded-lg bg-indigo-500 text-white text-sm font-semibold hover:bg-indigo-600 transition-colors"
          >
            Book Now
          </NavLink>
        </nav>

        {/* Mobile: demo badge + hamburger */}
        <div className="flex items-center gap-2 md:hidden">
          <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-700 text-xs font-semibold border border-indigo-300 sm:hidden">
            Demo
          </span>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="p-2 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors"
          >
            {open ? (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <nav
          className="md:hidden bg-white border-t border-stone-100 px-4 pb-4 flex flex-col gap-1"
          aria-label="Mobile navigation"
        >
          {navLinks.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              className={({ isActive }) =>
                `block py-3 px-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? "text-indigo-500 bg-indigo-50"
                    : "text-slate-700 hover:bg-slate-50"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
          <Link
            to="/apartments"
            className="mt-2 py-3 px-4 rounded-lg bg-indigo-500 text-white text-sm font-semibold text-center hover:bg-indigo-600 transition-colors"
          >
            Book Now
          </Link>
        </nav>
      )}
    </header>
  );
}
