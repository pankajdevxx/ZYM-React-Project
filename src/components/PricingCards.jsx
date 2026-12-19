import { Check, MoveUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";

export const plans = [
  {
    name: "Core Access",
    monthly: 19,
    yearly: 15,
    description: "Your essentials, done exceptionally well.",
    features: ["Full gym floor access", "Locker room & amenities", "One guest pass / month", "Member community"],
  },
  {
    name: "Performance",
    monthly: 39,
    yearly: 31,
    description: "More guidance for the goals you have in mind.",
    features: ["Everything in Core", "4 coached classes / month", "Quarterly movement screen", "Recovery suite access"],
    featured: true,
  },
  {
    name: "Elite Performance",
    monthly: 79,
    yearly: 63,
    description: "The complete ZYM experience, built around you.",
    features: ["Everything in Performance", "2 personal training sessions", "Unlimited group classes", "Priority recovery bookings"],
  },
];

export function PricingCard({ plan, index, yearly = false }) {
  const reduceMotion = useReducedMotion();
  const price = yearly ? plan.yearly : plan.monthly;

  return (
    <motion.article
      className={`price-card${plan.featured ? " price-card--featured" : ""}`}
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.55, delay: index * 0.08 }}
      whileHover={reduceMotion ? undefined : { y: -5 }}
    >
      {plan.featured && <span className="popular-tag">Member favourite</span>}
      <div className="price-card-top">
        <span className="plan-name">{plan.name}</span>
        <MoveUpRight size={17} aria-hidden="true" />
      </div>
      <p className="plan-description">{plan.description}</p>
      <div className="price-line" aria-live="polite">
        <span className="price-dollar">$</span>
        <span className="price-value">{price}</span>
        <span className="price-unit">/ month</span>
      </div>
      <p className="billing-note">{yearly ? "Billed annually · save 20%" : "Billed monthly · cancel anytime"}</p>
      <Link to={`/contact?plan=${encodeURIComponent(plan.name)}`} className={`button ${plan.featured ? "button--primary" : "button--outline"} plan-button`}>
        Choose {plan.name.split(" ")[0]}
        <MoveUpRight size={15} aria-hidden="true" />
      </Link>
      <div className="feature-list-label">YOUR MEMBERSHIP INCLUDES</div>
      <ul className="feature-list">
        {plan.features.map((feature) => (
          <li key={feature}><Check size={14} aria-hidden="true" />{feature}</li>
        ))}
      </ul>
    </motion.article>
  );
}
