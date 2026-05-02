import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="navbar">

      <div className="navbar-left">
        <span className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? '✕' : '☰'}
        </span>
        <h1 className="navbar-logo">Bows by Mary</h1>
      </div>

      <div className={`navbar-links ${menuOpen ? 'open' : ''}`}>
        <a href="#">Home</a>
        <a href="#">Categories</a>
        <a href="#">Contact</a>
      </div>

      <div className="navbar-icons">
        <span>🤍</span>
        <span>🛒</span>
      </div>

    </nav>
  );
}

export default Navbar;