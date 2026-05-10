import { useState } from "react";
import { Link } from "react-router-dom";

function Navbar({ liked, cart }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <span className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? "✕" : "☰"}
        </span>
        <h1 className="navbar-logo">Bows by Mary</h1>
      </div>

      <div className={`navbar-links ${menuOpen ? "open" : ""}`}>
        <Link to="/">Home</Link> {/* NEW - changed a tag to Link */}
        <Link to="/all-products">Categories</Link>{" "}
        {/* NEW - changed a tag to Link */}
        <Link to="/">Contact</Link> {/* NEW - changed a tag to Link */}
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
