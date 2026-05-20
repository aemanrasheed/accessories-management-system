import { useState } from "react";
import "../styles/CustomizePage.css";

function CustomizePage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    whatsapp: "",
    category: "",
    color: "",
    material: "",
    description: "",
  });

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:5000/api/customizations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        setSubmitted(true);
      } else {
        alert("Something went wrong!");
      }
    } catch (error) {
      alert("Something went wrong!");
    }
  }

  if (submitted) {
    return (
      <div className="customize-page">
        <div className="customize-success">
          <h2>🎀 Request Submitted!</h2>
          // ✅ FIX:
          <p>
            Thank you {formData.name}! We will contact you on WhatsApp:{" "}
            {formData.whatsapp}
          </p>
          <a
            href={`https://wa.me/92XXXXXXXXXX`}
            href={`https://wa.me/92XXXXXXXXXX`}
            target="_blank"
            rel="noopener noreferrer"
            className="whatsapp-btn"
          >
            💬 Chat on WhatsApp
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="customize-page">
      <div className="customize-header">
        <h1>Request Customization 🎀</h1>
        <p>Tell us what you want and we will make it just for you!</p>
      </div>

      <div className="customize-form-wrapper">
        <form onSubmit={handleSubmit} className="customize-form">
          <div className="customize-form-grid">
            <div className="form-group">
              <label>Your Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Sara Khan"
                required
              />
            </div>

            <div className="form-group">
              <label>WhatsApp Number *</label>
              <input
                type="text"
                name="whatsapp"
                value={formData.whatsapp}
                onChange={handleChange}
                placeholder="e.g. 03001234567"
                required
              />
            </div>

            <div className="form-group">
              <label>Category *</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
              >
                <option value="">Select Category</option>
                <option value="Bows">Bows</option>
                <option value="Bracelets">Bracelets</option>
                <option value="Lockets">Lockets</option>
                <option value="Phone Charms">Phone Charms</option>
              </select>
            </div>

            <div className="form-group">
              <label>Color Preference *</label>
              <input
                type="text"
                name="color"
                value={formData.color}
                onChange={handleChange}
                placeholder="e.g. Pink, White, Red"
                required
              />
            </div>

            <div className="form-group">
              <label>Material Preference</label>
              <input
                type="text"
                name="material"
                value={formData.material}
                onChange={handleChange}
                placeholder="e.g. Satin, Velvet, Beads"
              />
            </div>
          </div>

          <div className="form-group">
            <label>Description *</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe your customization request in detail..."
              required
              maxLength={300}
            />
          </div>

          <button type="submit" className="customize-submit-btn">
            Submit Request 🎀
          </button>
        </form>
      </div>
    </div>
  );
}

export default CustomizePage;
