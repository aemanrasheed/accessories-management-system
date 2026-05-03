import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "../styles/Sidebar.css";

const navLinks = [
  { icon: "📊", label: "Dashboard", path: "/admin/dashboard" },
  { icon: "🛍️", label: "Products", path: "/admin/products" },
  { icon: "🗂️", label: "Categories", path: "/admin/categories" },
  { icon: "📦", label: "Orders", path: "/admin/orders" },
  { icon: "👥", label: "Customers", path: "/admin/customers" },
  { icon: "📉", label: "Inventory", path: "/admin/inventory" },
  { icon: "⭐", label: "Reviews", path: "/admin/reviews" },
];

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const handleNavigate = (path) => {
    navigate(path);
    setIsOpen(false);
  };

  const handleLogout = () => {
    navigate("/admin/login");
  };

  return (
    <>
      {/* Hamburger button for mobile */}
      <button className="sidebar-toggle" onClick={() => setIsOpen(!isOpen)}>
        ☰
      </button>

      {/* Overlay for mobile */}
      <div
        className={`sidebar-overlay ${isOpen ? "open" : ""}`}
        onClick={() => setIsOpen(false)}
      />

      {/* Sidebar */}
      <div className={`sidebar ${isOpen ? "open" : ""}`}>

        {/* Brand */}
        <div className="sidebar-brand">
          <div className="sidebar-avatar">🎀</div>
          <h2>Bows by Mary</h2>
          <p>Admin Panel</p>
        </div>

        {/* Nav Links */}
        <nav className="sidebar-nav">
          {navLinks.map((link) => (
            <button
              key={link.path}
              className={`sidebar-link ${location.pathname === link.path ? "active" : ""}`}
              onClick={() => handleNavigate(link.path)}
            >
              <span className="icon">{link.icon}</span>
              {link.label}
            </button>
          ))}
        </nav>

        {/* Logout */}
        <div className="sidebar-logout">
          <button onClick={handleLogout}>
            <span>🚪</span>
            Logout
          </button>
        </div>

      </div>
    </>
  );
};

export default Sidebar;