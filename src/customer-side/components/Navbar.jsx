import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

function Navbar({ liked, cart }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate(); // ADD THIS
  const location = useLocation(); // ADD THIS - tells us which page we are on

  function handleScrollTo(sectionId) {
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        if (sectionId === "hero-section") {
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else {
          const section = document.getElementById(sectionId);
          if (section) {
            const top =
              section.getBoundingClientRect().top + window.scrollY - 80;
            window.scrollTo({ top, behavior: "smooth" });
          }
        }
      }, 300);
    } else {
      if (sectionId === "hero-section") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        const section = document.getElementById(sectionId);
        if (section) {
          const top = section.getBoundingClientRect().top + window.scrollY - 80;
          window.scrollTo({ top, behavior: "smooth" });
        }
      }
    }
  }
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <span className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? "✕" : "☰"}
        </span>
        <h1 className="navbar-logo">Bows by Mary</h1>
      </div>

      <div className={`navbar-links ${menuOpen ? "open" : ""}`}>
        <span
          onClick={() => handleScrollTo("hero-section")}
          style={{ cursor: "pointer" }}
        >
          Home
        </span>
        <span
          onClick={() => handleScrollTo("categories-section")}
          style={{ cursor: "pointer" }}
        >
          Categories
        </span>
        <Link
          to="/customize"
          style={{ color: "white", fontWeight: "bold", textDecoration: "none" }}
        >
          Customize
        </Link>{" "}
        {/* ADD THIS */}
        <span
          onClick={() => handleScrollTo("footer-section")}
          style={{ cursor: "pointer" }}
        >
          Contact
        </span>
      </div>
      <div className="navbar-icons">
        <Link to="/wishlist" className="wishlist-icon">
          {" "}
          {/* NEW - changed span to Link */}
          🤍
          {liked.length > 0 && (
            <span className="wishlist-count">{liked.length}</span>
          )}{" "}
          {/* NEW - shows count */}
        </Link>
        <Link to="/cart" className="wishlist-icon">
          🛒
          {cart.length > 0 && (
            <span className="wishlist-count">{cart.length}</span>
          )}
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
