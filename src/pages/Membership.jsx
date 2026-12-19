import { useState } from "react";
import { ArrowUpRight, Check, CircleHelp } from "lucide-react";
import { Link } from "react-router-dom";
import { PageIntro, Reveal } from "../components/Primitives.jsx";
import { plans, PricingCard } from "../components/PricingCards.jsx";

const faqs = [
  { question: "Can I try the club before joining?", answer: "Of course. Your first visit is on us. Book a tour and we'll show you around, introduce you to the team, and help you find a session to try." },
  { question: "Can I change my membership later?", answer: "Yes. Upgrade, switch, or pause your membership with 30 days' notice. We keep the process simple — just talk to our front desk team." },
  { question: "Are classes included?", answer: "Performance includes four coached classes per month. Elite includes unlimited classes. Core members can add class packs whenever they like." },
];

export default function Membership() {
  const [yearly, setYearly] = useState(false);

  return (
    <>
      <PageIntro eyebrow="MEMBERSHIP, MADE PERSONAL" title={<>Choose your<br /><em>kind of strong.</em></>} copy="Thoughtful options, no hidden extras. Start with what feels right and make it your own as you go." />
      <section className="section wrap membership-page">
        <Reveal className="membership-controls">
          <p><span className="availability-dot" /> A little room for you this month</p>
          <div className="billing-switch" role="group" aria-label="Membership billing period">
            <button type="button" className={!yearly ? "is-selected" : ""} onClick={() => setYearly(false)}>Monthly</button>
            <button type="button" className={yearly ? "is-selected" : ""} onClick={() => setYearly(true)}>Yearly <span>−20%</span></button>
          </div>
        </Reveal>
        <div className="pricing-grid pricing-grid--page">
          {plans.map((plan, index) => <PricingCard key={plan.name} plan={plan} index={index} yearly={yearly} />)}
        </div>
        <Reveal className="membership-promise">
          <span className="promise-icon"><Check size={18} /></span>
          <div><strong>No joining fee. No awkward contracts.</strong><p>Come for a tour, ask anything, and take your time deciding.</p></div>
          <Link to="/contact">Get in touch <ArrowUpRight size={14} /></Link>
        </Reveal>
      </section>
      <section className="section section--soft faq-section">
        <div className="wrap faq-layout">
          <Reveal className="faq-heading">
            <span className="eyebrow">GOOD QUESTIONS</span>
            <h2>A few things<br /><em>you might wonder.</em></h2>
            <p>Still curious? We're real people, and happy to chat.</p>
            <Link to="/contact" className="text-link">Ask us anything <ArrowUpRight size={15} /></Link>
          </Reveal>
          <div className="faq-list">
            {faqs.map((item, index) => (
              <Reveal className="faq-item" key={item.question} delay={index * 0.06}>
                <span className="faq-icon"><CircleHelp size={17} /></span>
                <div><h3>{item.question}</h3><p>{item.answer}</p></div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
