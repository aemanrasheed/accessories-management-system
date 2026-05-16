import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

function Navbar({ liked, cart }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate(); // ADD THIS
  const location = useLocation(); // ADD THIS - tells us which page we are on

  // ADD THIS FUNCTION
  function handleScrollTo(sectionId) {
    if (location.pathname !== "/") {
      // if not on home page, go to home first then scroll
      navigate("/");
      setTimeout(() => {
        const section = document.getElementById(sectionId);
        if (section) {
          section.scrollIntoView({ behavior: "smooth" });
        }
      }, 300); // wait for page to load then scroll
    } else {
      // already on home page, just scroll
      const section = document.getElementById(sectionId);
      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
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
        <Link to="/">Home</Link> {/* goes to top of home page */}
        <span
          onClick={() => handleScrollTo("categories-section")}
          style={{ cursor: "pointer" }}
        >
          Categories
        </span>{" "}
        {/* scrolls to categories */}
        <span
          onClick={() => handleScrollTo("footer-section")}
          style={{ cursor: "pointer" }}
        >
          Contact
        </span>{" "}
        {/* scrolls to footer */}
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
