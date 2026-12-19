import ServiceCard from "../components/ServiceCard.jsx";
import { PageIntro, Reveal } from "../components/Primitives.jsx";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const services = [
  { title: "Strength training", description: "Build a foundation that carries into everything else you do.", image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=1100&q=85" },
  { title: "Personal coaching", description: "One-to-one sessions, shaped around your goals and your life.", image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1100&q=85" },
  { title: "Cardio & conditioning", description: "Find your rhythm with the right mix of energy and endurance.", image: "https://images.unsplash.com/photo-1538805060514-97d9cc17730c?auto=format&fit=crop&w=1100&q=85" },
  { title: "CrossFit", description: "Variety, community, and a little good-natured challenge.", image: "https://images.unsplash.com/photo-1517963879433-6ad2b056d712?auto=format&fit=crop&w=1100&q=85" },
  { title: "Yoga & meditation", description: "Make time to reset, breathe, and reconnect with your body.", image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=1100&q=85" },
  { title: "Weight loss", description: "Supportive coaching and sustainable habits, at your pace.", image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1100&q=85" },
  { title: "Muscle building", description: "A focused plan to help you build strength and muscle over time.", image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1100&q=85" },
];

export default function Services() {
  return (
    <>
      <PageIntro eyebrow="WAYS TO MOVE" title={<>Find the training<br /><em>that feels like you.</em></>} copy="Different days call for different things. Explore a little, try something new, and build a routine that works for your life." />
      <section className="section wrap services-page">
        <div className="service-grid service-grid--full">
          {services.map((service, index) => <ServiceCard key={service.title} service={service} index={index} />)}
        </div>
        <Reveal className="service-note">
          <div><span className="eyebrow">NOT SURE WHERE TO START?</span><h2>We'll figure it out <em>together.</em></h2></div>
          <Link className="button button--primary" to="/contact">Talk to a coach <ArrowUpRight size={17} /></Link>
        </Reveal>
      </section>
    </>
  );
}
