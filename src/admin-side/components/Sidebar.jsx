import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { MdDashboard, MdInventory, MdRateReview } from "react-icons/md";
import { FiShoppingBag, FiPackage, FiUsers, FiLogOut } from "react-icons/fi";
import { BiCategory } from "react-icons/bi";
import "../styles/Sidebar.css";

const navLinks = [
  { icon: <MdDashboard />, label: "Dashboard", path: "/admin/dashboard" },
  { icon: <FiShoppingBag />, label: "Products", path: "/admin/products" },
  { icon: <BiCategory />, label: "Categories", path: "/admin/categories" },
  { icon: <FiPackage />, label: "Orders", path: "/admin/orders" },
  { icon: <FiUsers />, label: "Customers", path: "/admin/customers" },
  { icon: <MdRateReview />, label: "Reviews", path: "/admin/reviews" },
];

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const handleNavigate = (path) => {
    navigate(path);
    setIsOpen(false);
  };

  const handleLogout = () => {
    setShowLogoutModal(true);
  };

  const confirmLogout = () => {
    localStorage.removeItem("isAdminAuthenticated"); // Clears session flag
    setShowLogoutModal(false);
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
            <FiLogOut />
            Logout
          </button>
        </div>

      </div>

      {/* Logout Modal */}
      {showLogoutModal && (
        <div className="modal-overlay" onClick={() => setShowLogoutModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>Logout</h2>
            <p style={{ fontSize: "14px", color: "#666", marginBottom: "1.5rem" }}>
              Are you sure you want to logout?
            </p>
            <div className="modal-actions">
              <button
                className="btn-modal-cancel"
                onClick={() => setShowLogoutModal(false)}
              >
                Cancel
              </button>
              <button
                className="btn-modal-save"
                onClick={confirmLogout}
              >
                Yes, Logout
              </button>
            </div>
          </div>
        </div>
      )}

    </>
  );
};

export default Sidebar;