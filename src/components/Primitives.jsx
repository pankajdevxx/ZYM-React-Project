import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { animate, useInView, useMotionValue, useTransform } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

export function AnimatedCount({ value, suffix = "" }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (current) => Math.round(current));
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) {
      count.set(value);
      return undefined;
    }
    if (!isInView) return undefined;
    const controls = animate(count, value, { duration: 1.15, ease: "easeOut" });
    return () => controls.stop();
  }, [count, isInView, reduceMotion, value]);

  return <span ref={ref} aria-label={`${value}${suffix}`}><motion.span aria-hidden="true">{rounded}</motion.span>{suffix}</span>;
}

export function Reveal({ children, className = "", delay = 0, ...props }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({ eyebrow, title, copy, light = false, centered = false }) {
  return (
    <div className={`section-heading${light ? " section-heading--light" : ""}${centered ? " section-heading--center" : ""}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      {copy && <p>{copy}</p>}
    </div>
  );
}

export function ActionLink({ to, children, variant = "primary", icon = true, ...props }) {
  return (
    <Link className={`button button--${variant}`} to={to} {...props}>
      <span>{children}</span>
      {icon && <ArrowUpRight size={17} strokeWidth={1.8} aria-hidden="true" />}
    </Link>
  );
}

export function RoundLink({ to, label, children }) {
  return (
    <Link className="round-link" to={to} aria-label={label}>
      {children || <ArrowDownRight size={19} aria-hidden="true" />}
    </Link>
  );
}

export function PageIntro({ eyebrow, title, copy }) {
  return (
    <section className="page-intro wrap">
      <Reveal>
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        {copy && <p>{copy}</p>}
      </Reveal>
    </section>
  );
}
