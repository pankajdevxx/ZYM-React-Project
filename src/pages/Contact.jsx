import { useState } from "react";
import { ArrowUpRight, Clock3, MapPin, Phone, Send } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import { PageIntro, Reveal } from "../components/Primitives.jsx";

export default function Contact() {
  const [params] = useSearchParams();
  const plan = params.get("plan") || "";
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`A visit to ZYM${plan ? ` — ${plan}` : ""}`);
    const body = encodeURIComponent(
      `Hi ZYM team,\n\n${form.get("message")}\n\nName: ${form.get("name")}\nEmail: ${form.get("email")}\n${form.get("phone") ? `Phone: ${form.get("phone")}` : ""}`,
    );
    window.location.href = `mailto:hello@zym.fit?subject=${subject}&body=${body}`;
    setSubmitted(true);
  }

  return (
    <>
      <PageIntro eyebrow="COME SAY HELLO" title={<>Your first visit<br /><em>starts right here.</em></>} copy="Questions, a quick tour, or just curious about the space? We’d love to hear from you." />
      <section className="section wrap contact-layout">
        <Reveal className="contact-form-panel">
          <span className="eyebrow">LET'S MAKE IT HAPPEN</span>
          <h2>Tell us a little<br /><em>about you.</em></h2>
          <p>Leave a note and we'll get back to you soon. Or stop by — there's always someone happy to show you around.</p>
          {submitted && <div className="form-notice" role="status">Your email app should open with your message ready to send. We look forward to meeting you.</div>}
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <label>Your name<input name="name" type="text" autoComplete="name" placeholder="How should we address you?" required /></label>
              <label>Email address<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></label>
            </div>
            <label>Phone <span className="optional">(optional)</span><input name="phone" type="tel" autoComplete="tel" placeholder="+1 (555) 000-0000" /></label>
            <label>What’s on your mind?<textarea name="message" rows="4" placeholder={plan ? `I'm interested in the ${plan} membership...` : "I'd love to come by for a tour..."} required /></label>
            <button className="button button--primary form-submit" type="submit">Send a note <Send size={15} /></button>
            <span className="form-privacy">By sending, your email app will open so you can send this note directly to our team.</span>
          </form>
        </Reveal>

        <Reveal className="contact-aside" delay={0.12}>
          <div className="contact-details">
            <span className="eyebrow">FIND YOUR WAY HERE</span>
            <h3>Good energy,<br /><em>right around the corner.</em></h3>
            <a className="contact-detail" href="https://maps.google.com/?q=Brooklyn+NY" target="_blank" rel="noreferrer">
              <span><MapPin size={17} /></span><span><strong>Come by</strong><small>124 Wythe Avenue<br />Brooklyn, NY 11249</small></span><ArrowUpRight size={15} />
            </a>
            <a className="contact-detail" href="tel:+17185550142">
              <span><Phone size={17} /></span><span><strong>Give us a ring</strong><small>+1 (718) 555-0142</small></span><ArrowUpRight size={15} />
            </a>
            <div className="contact-detail">
              <span><Clock3 size={17} /></span><span><strong>When we're here</strong><small>Weekdays 6am–10pm<br />Weekends 8am–8pm</small></span>
            </div>
            <a className="whatsapp-link" href="https://wa.me/?text=Hi%20ZYM%2C%20I%27d%20love%20to%20learn%20more%20about%20the%20club." target="_blank" rel="noreferrer">
              Message us on WhatsApp <ArrowUpRight size={15} />
            </a>
          </div>
          <div className="map-frame">
            <iframe
              title="Map showing the Brooklyn neighborhood"
              src="https://maps.google.com/maps?q=Brooklyn%2C%20NY&t=&z=13&ie=UTF8&iwloc=&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <a href="https://maps.google.com/?q=Brooklyn+NY" target="_blank" rel="noreferrer" className="map-open">Open in maps <ArrowUpRight size={13} /></a>
          </div>
        </Reveal>
      </section>
    </>
  );
}
