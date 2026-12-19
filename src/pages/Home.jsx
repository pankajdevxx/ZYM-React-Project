import { useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, Play, Sparkles } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import { ActionLink, AnimatedCount, Reveal, SectionHeading } from "../components/Primitives.jsx";
import ServiceCard from "../components/ServiceCard.jsx";
import { plans, PricingCard } from "../components/PricingCards.jsx";

const services = [
  {
    title: "Strength training",
    description: "A considered approach to building lasting strength.",
    image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "Personal coaching",
    description: "Expert attention, with a plan made for you.",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "Yoga & recovery",
    description: "Find a little more space in every movement.",
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=900&q=85",
  },
];

export default function Home() {
  const reduceMotion = useReducedMotion();
  const [yearly, setYearly] = useState(false);
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start end", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], [-10, 10]);

  return (
    <>
      <section className="hero wrap">
        <div className="hero-copy">
          <motion.div
            className="hero-copy-inner"
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="eyebrow hero-eyebrow"><span className="eyebrow-dot" /> YOUR FITNESS JOURNEY STARTS HERE</span>
            <h1><span className="hero-firstline"><span>Stronger</span> every day</span><br />starts here<span className="hero-period">.</span></h1>
            <p className="hero-description">
              A space to move with purpose, build real strength, and feel at home in your body. Your next chapter starts with one good session.
            </p>
            <div className="hero-actions">
              <ActionLink to="/membership">Get started</ActionLink>
              <a className="watch-link" href="#our-space">
                <span className="watch-icon"><Play size={12} fill="currentColor" aria-hidden="true" /></span>
                <span>Explore the club</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            className="hero-proof"
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <div className="proof-people" aria-hidden="true">
              <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80" alt="" />
              <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80" alt="" />
              <img src="https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=100&q=80" alt="" />
              <span>+2k</span>
            </div>
            <div className="proof-copy"><strong><AnimatedCount value={25} suffix="K+ community" /></strong><span>Good people. Good energy.</span></div>
            <div className="proof-rating"><strong>4.9<span> / 5</span></strong><span className="rating-stars">★★★★★</span><small><AnimatedCount value={20} suffix="K+ reviews" /></small></div>
          </motion.div>
        </div>

        <motion.div
          className="hero-visual"
          ref={heroRef}
          initial={reduceMotion ? false : { opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.img
            className="hero-athlete"
            src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1300&q=90"
            alt="Athlete lifting a barbell during a strength training session"
            fetchPriority="high"
            style={reduceMotion ? undefined : { y: imageY }}
          />
          <div className="hero-image-shade" />
          <div className="hero-image-label"><span>THE WORK IS YOURS</span><span>01 — 05</span></div>
          <motion.div
            className="hero-note"
            animate={reduceMotion ? undefined : { y: [0, -6, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            <span className="hero-note-icon"><Sparkles size={16} /></span>
            <span><strong>Find your pace.</strong><small>We'll meet you there.</small></span>
          </motion.div>
          <a className="hero-scroll" href="#our-space" aria-label="Scroll to discover ZYM">
            <span>SCROLL TO DISCOVER</span><ArrowDown size={15} />
          </a>
        </motion.div>
      </section>

      <section className="intro-band" id="our-space">
        <div className="wrap intro-band-inner">
          <Reveal><span className="eyebrow">MORE THAN A WORKOUT</span></Reveal>
          <Reveal><p>Room to move. Space to reset.<br /><span>Your kind of strong.</span></p></Reveal>
          <Reveal><ActionLink to="/about" variant="text">Get to know ZYM</ActionLink></Reveal>
        </div>
      </section>

      <section className="section wrap home-about">
        <Reveal className="home-about-photo">
          <img src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1100&q=85" alt="Sunlit training floor at ZYM" loading="lazy" />
          <span className="image-caption">A PLACE TO SHOW UP AS YOU ARE.</span>
        </Reveal>
        <Reveal className="home-about-copy" delay={0.1}>
          <span className="eyebrow">A BETTER KIND OF GYM</span>
          <h2>Built around<br />how you <em>feel.</em></h2>
          <p>We believe training should add to your life, not take it over. So we made a welcoming space with thoughtful coaching, considered design, and room for every kind of progress.</p>
          <ActionLink to="/about" variant="text">Our story</ActionLink>
          <div className="home-metrics">
            <div><strong><AnimatedCount value={25} suffix="k+" /></strong><small>community members</small></div>
            <div><strong><AnimatedCount value={20} suffix="+" /></strong><small>coaches who care</small></div>
            <div><strong>01</strong><small>community, always</small></div>
          </div>
        </Reveal>
      </section>

      <section className="section section--soft">
        <div className="wrap">
          <Reveal className="section-topline">
            <SectionHeading eyebrow="FIND YOUR FLOW" title={<>Training that<br /><em>fits your life.</em></>} copy="Good training meets you where you are, then helps you find out what you're capable of." />
            <ActionLink to="/services" variant="outline">Explore all training</ActionLink>
          </Reveal>
          <div className="service-grid service-grid--home">
            {services.map((service, index) => <ServiceCard key={service.title} service={service} index={index} />)}
          </div>
        </div>
      </section>

      <section className="section wrap home-pricing">
        <Reveal className="section-topline">
          <SectionHeading eyebrow="YOUR NEXT CHAPTER" title={<>Choose your<br /><em>kind of strong.</em></>} copy="Memberships that give you what you need, and a little room to grow." />
          <div className="billing-switch" role="group" aria-label="Membership billing period">
            <button type="button" className={!yearly ? "is-selected" : ""} onClick={() => setYearly(false)}>Monthly</button>
            <button type="button" className={yearly ? "is-selected" : ""} onClick={() => setYearly(true)}>Yearly <span>−20%</span></button>
          </div>
        </Reveal>
        <div className="pricing-grid">
          {plans.map((plan, index) => <PricingCard key={plan.name} plan={plan} index={index} yearly={yearly} />)}
        </div>
        <p className="pricing-footnote">Not sure where to start? <Link to="/contact">Come in for a tour <ArrowUpRight size={13} /></Link></p>
      </section>

      <section className="home-cta">
        <div className="wrap home-cta-inner">
          <Reveal>
            <span className="eyebrow">YOUR FIRST SESSION IS ON US</span>
            <h2>Good things start<br />with <em>showing up.</em></h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p>Come see the space, meet your people, and try a session. No pressure, no big speech — just a warm welcome.</p>
            <Link className="button button--light" to="/contact">Book a visit <ArrowUpRight size={17} /></Link>
          </Reveal>
        </div>
        <span className="home-cta-watermark">ZYM</span>
      </section>
    </>
  );
}
