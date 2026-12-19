import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Link, NavLink } from "react-router-dom";

const links = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Membership", to: "/membership" },
  { label: "Contact", to: "/contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <header className="site-header">
      <nav className="nav-shell" aria-label="Main navigation">
        <Link className="brand" to="/" onClick={() => setOpen(false)} aria-label="ZYM home">
          <span className="brand-mark">Z</span>
          <span className="brand-name">ZYM<span>.</span></span>
        </Link>

        <div className="desktop-nav">
          {links.map(({ label, to }) => (
            <NavLink key={to} to={to} end={to === "/"} className="nav-link">
              {({ isActive }) => (
                <span className="nav-link-inner">
                  {label}
                  {isActive && (
                    <motion.span
                      className="nav-indicator"
                      layoutId="active-navigation"
                      transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                </span>
              )}
            </NavLink>
          ))}
        </div>

        <Link className="nav-cta" to="/membership">
          Join the club <ArrowUpRight size={15} aria-hidden="true" />
        </Link>
        <button
          className="menu-toggle"
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        >
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-nav"
            initial={reduceMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            {links.map(({ label, to }, index) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/"}
                className="mobile-nav-link"
                onClick={() => setOpen(false)}
              >
                <span className="mobile-nav-index">0{index + 1}</span>
                {label}
                <ArrowUpRight size={16} aria-hidden="true" />
              </NavLink>
            ))}
            <Link className="button button--primary mobile-join" to="/membership" onClick={() => setOpen(false)}>
              Join the club <ArrowUpRight size={17} />
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
