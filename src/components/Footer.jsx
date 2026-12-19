import { ArrowUpRight, Instagram, MoveUpRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-main">
          <div className="footer-brand-block">
            <Link className="brand" to="/" aria-label="ZYM home">
              <span className="brand-mark">Z</span>
              <span className="brand-name">ZYM<span>.</span></span>
            </Link>
            <p>Make room for your strongest self.</p>
          </div>
          <div className="footer-links">
            <span className="footer-label">Explore</span>
            <Link to="/about">Our story</Link>
            <Link to="/services">Training</Link>
            <Link to="/membership">Membership</Link>
          </div>
          <div className="footer-links">
            <span className="footer-label">Find us</span>
            <a href="https://maps.google.com/?q=Brooklyn+NY" target="_blank" rel="noreferrer">Brooklyn, New York</a>
            <a href="mailto:hello@zym.fit">hello@zym.fit</a>
            <a href="tel:+17185550142">+1 (718) 555-0142</a>
          </div>
          <a className="footer-social" href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram">
            <Instagram size={18} />
            <span>Follow the movement</span>
            <MoveUpRight size={14} />
          </a>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} ZYM Training Club</span>
          <span>Move with intention. <ArrowUpRight size={13} /></span>
        </div>
      </div>
    </footer>
  );
}
