import { NavLink } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div>
          <div className="footer__brand">TRAVEL</div>
          <p className="muted">Plan smarter. Travel better.</p>
        </div>

        <div className="footer__links">
          <NavLink to="/terms" className="footer__link">Terms</NavLink>
          <NavLink to="/privacy" className="footer__link">Privacy</NavLink>
          <NavLink to="/contact" className="footer__link">Contact</NavLink>
        </div>
      </div>
    </footer>
  );
}
