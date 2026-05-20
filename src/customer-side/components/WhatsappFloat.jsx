import React from "react";
import { useLocation } from "react-router-dom"; // Built-in React Router hook

const WhatsAppFloat = () => {
  const location = useLocation();

  // SECURITY CHECK: If the user is browsing ANY admin panel URL route,
  // do not render the floating icon on screen.
  if (location.pathname.startsWith("/admin")) {
    return null; // Returns completely empty space, leaving your admin panel pristine!
  }

  // --- Your Teammate's Original WhatsApp Link & Render Code stays completely untouched below ---
  const whatsappUrl = "https://wa.me/923324992055?text=Hello!%20I%20have%20a%20question%20about%20Bows%20by%20Mary.";

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        position: "fixed",
        bottom: "30px",
        right: "30px",
        zIndex: 999999,
        display: "block",
        width: "60px",
        height: "60px",
        cursor: "pointer",
        transition: "transform 0.2s ease-in-out"
      }}
      onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.1)")}
      onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1.0)")}
    >
      <img 
        src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" 
        alt="WhatsApp"
        style={{
          width: "100%",
          height: "100%",
          display: "block",
          boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
          borderRadius: "50%"
        }}
      />
    </a>
  );
};

export default WhatsAppFloat;
