import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__logo">NOIR STUDIO</div>
      <div className="footer__links">
        <Link to="/men">Men</Link>
        <Link to="/women">Women</Link>
        <a href="#about">About</a>
        <a href="#book">Book Now</a>
      </div>
      <div className="footer__contact">
        📍 Bengaluru, Karnataka · 📞 +91 98765 43210
      </div>
      <div className="footer__copyright">
        © 2025 Noir Studio. All rights reserved.
      </div>
    </footer>
  )
}
