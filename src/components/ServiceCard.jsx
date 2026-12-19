import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";

export default function ServiceCard({ service, index = 0 }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.article
      className="service-card"
      initial={reduceMotion ? false : { opacity: 0, y: 22 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay: Math.min(index % 3, 2) * 0.08 }}
    >
      <img src={service.image} alt="" loading="lazy" />
      <div className="service-card-shade" />
      <div className="service-card-content">
        <span className="service-number">0{index + 1} / ZYM TRAINING</span>
        <h3>{service.title}</h3>
        <p>{service.description}</p>
        <Link to="/contact" className="service-arrow" aria-label={`Ask about ${service.title}`}>
          <ArrowUpRight size={19} />
        </Link>
      </div>
    </motion.article>
  );
}
