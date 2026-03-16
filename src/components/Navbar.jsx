import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const toggleMenu = () => setMenuOpen((prev) => !prev)
  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <nav className="navbar">
        <Link to="/" className="navbar__logo">
          NOIR STUDIO
        </Link>
        <button
          className={`navbar__hamburger ${menuOpen ? 'open' : ''}`}
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </nav>

      <div className={`overlay-menu ${menuOpen ? 'open' : ''}`}>
        <Link to="/" onClick={closeMenu}>Home</Link>
        <Link to="/men" onClick={closeMenu}>Men</Link>
        <Link to="/women" onClick={closeMenu}>Women</Link>
        <a href="#about" onClick={closeMenu}>About</a>
        <a href="#book" onClick={closeMenu}>Book Now</a>
      </div>
    </>
  )
}
