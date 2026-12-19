import { ArrowUpRight, Heart, Target } from "lucide-react";
import { ActionLink, PageIntro, Reveal, SectionHeading } from "../components/Primitives.jsx";

const trainers = [
  { name: "Jordan Lee", title: "Strength & conditioning", image: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=750&q=85" },
  { name: "Maya Chen", title: "Movement & recovery", image: "https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=750&q=85" },
  { name: "Andre Brooks", title: "Performance coach", image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=750&q=85" },
];

export default function About() {
  return (
    <>
      <PageIntro eyebrow="THE ZYM STORY" title={<>A little less pressure.<br /><em>A lot more possibility.</em></>} copy="We made the kind of gym we always wanted to walk into: considered, welcoming, and built around the good things movement can do." />

      <section className="wrap about-story section">
        <Reveal className="about-story-image">
          <img src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1300&q=85" alt="Inside the ZYM training club" />
          <span className="image-caption">OUR HOME IN BROOKLYN, NY</span>
        </Reveal>
        <Reveal className="about-story-copy" delay={0.1}>
          <span className="eyebrow">OUR STORY</span>
          <h2>Made for real life.<br /><em>And real people.</em></h2>
          <p>ZYM began with a simple thought: what if a gym felt less like a test and more like a place you wanted to return to?</p>
          <p>We brought together great coaches, beautiful equipment, and a community that celebrates showing up. Today, we're still guided by that first idea — progress is personal, and everyone belongs in the room.</p>
          <div className="story-signature"><span className="signature-mark">Z</span><span>Here for your next chapter.<small>THE ZYM TEAM</small></span></div>
        </Reveal>
      </section>

      <section className="section section--soft">
        <div className="wrap">
          <Reveal><SectionHeading eyebrow="WHAT MOVES US" title={<>A stronger place<br /><em>to begin.</em></>} /></Reveal>
          <div className="purpose-grid">
            <Reveal className="purpose-card">
              <span className="purpose-icon"><Target size={20} /></span>
              <span className="eyebrow">OUR MISSION</span>
              <h3>Make movement<br />feel like yours.</h3>
              <p>We make thoughtful training accessible to more people — with expertise, encouragement, and the freedom to find your own way forward.</p>
              <span className="purpose-index">01 / 02</span>
            </Reveal>
            <Reveal className="purpose-card purpose-card--accent" delay={0.1}>
              <span className="purpose-icon"><Heart size={20} /></span>
              <span className="eyebrow">OUR VISION</span>
              <h3>A world that feels<br />good to move in.</h3>
              <p>A community where strength means more than numbers, and feeling better is every bit as worth celebrating as lifting heavier.</p>
              <span className="purpose-index">02 / 02</span>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section wrap">
        <Reveal className="section-topline">
          <SectionHeading eyebrow="GOOD PEOPLE, GREAT COACHES" title={<>Here for <em>your progress.</em></>} copy="The best coaching starts with listening. Meet a few of the people in your corner." />
          <ActionLink to="/contact" variant="text">Meet us in person</ActionLink>
        </Reveal>
        <div className="trainer-grid">
          {trainers.map((trainer, index) => (
            <Reveal key={trainer.name} className="trainer-card" delay={index * 0.08}>
              <div className="trainer-photo"><img src={trainer.image} alt={trainer.name} loading="lazy" /><span><ArrowUpRight size={16} /></span></div>
              <h3>{trainer.name}</h3><p>{trainer.title}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="about-manifesto">
        <div className="wrap manifesto-inner">
          <span className="eyebrow">A NOTE FROM US</span>
          <p>Come as you are.<br />Leave feeling <em>more like you.</em></p>
          <ActionLink to="/membership" variant="light">Find your membership</ActionLink>
        </div>
      </section>
    </>
  );
}
