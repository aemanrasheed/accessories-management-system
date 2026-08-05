import { useState, useEffect, useRef } from "react";
import "../styles/CustomizePage.css";

function CustomizePage() {
  const [submitted, setSubmitted] = useState(false);
  const [photos, setPhotos] = useState([]);
  const [photoPreviews, setPhotoPreviews] = useState([]);
  const [categories, setCategories] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    whatsapp: "",
    city: "",
    address: "",
    category: "",
    color: "",
    material: "",
    description: "",
  });
  const pageRef = useRef(null);

  useEffect(() => {
    if (submitted) window.scrollTo({ top: 0, behavior: "smooth" });
  }, [submitted]);

  useEffect(() => {
    fetch(
      "https://accessories-management-system-production.up.railway.app/api/categories",
    )
      .then((res) => res.json())
      .then((data) => setCategories(data))
      .catch((err) => console.log(err));
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          pageRef.current.classList.add("fly-in-visible");
        }
      },
      { threshold: 0.05 },
    );
    if (pageRef.current) observer.observe(pageRef.current);
    return () => observer.disconnect();
  }, []);

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  function handlePhoto(e) {
    const files = Array.from(e.target.files);
    const combined = [...photos, ...files].slice(0, 5);
    setPhotos(combined);
    setPhotoPreviews(combined.map((file) => URL.createObjectURL(file)));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const data = new FormData();
      Object.keys(formData).forEach((key) => data.append(key, formData[key]));
      photos.forEach((photo) => data.append("photos", photo));
      const response = await fetch(
        "https://accessories-management-system-production.up.railway.app/api/orders/custom",
        {
          method: "POST",
          body: data,
        },
      );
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
          <p>
            Thank you {formData.name}! We will contact you on WhatsApp:{" "}
            {formData.whatsapp}
          </p>
          <a
            href="https://wa.me/923324992055"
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
    <div className="customize-page fly-in" ref={pageRef}>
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
                onChange={(e) => {
                  const val = e.target.value.replace(/[^A-Za-z\s]/g, "");
                  setFormData({ ...formData, name: val });
                }}
                placeholder="e.g. Sara Khan"
                maxLength={50}
                minLength={3}
                required
              />
            </div>
            <div className="form-group">
              <label>WhatsApp Number *</label>
              <input
                type="text"
                name="whatsapp"
                value={formData.whatsapp}
                onChange={(e) => {
                  const val = e.target.value.replace(/[^0-9]/g, "");
                  setFormData({ ...formData, whatsapp: val });
                }}
                placeholder="e.g. 03001234567"
                maxLength={11}
                minLength={11}
                pattern="[0-9]{11}"
                title="Enter a valid 11-digit WhatsApp number"
                required
              />
            </div>
          </div>

          <div className="customize-form-grid">
            <div className="form-group">
              <label>City *</label>
              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={(e) => {
                  const val = e.target.value.replace(/[^A-Za-z\s]/g, "");
                  setFormData({ ...formData, city: val });
                }}
                placeholder="e.g. Lahore"
                maxLength={50}
                minLength={2}
                required
              />
            </div>
            <div className="form-group">
              <label>Full Address *</label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="e.g. House 5, Street 3"
                maxLength={100}
                minLength={5}
                required
              />
            </div>
          </div>

          <div className="customize-form-grid">
            <div className="form-group">
              <label>Category *</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
              >
                <option value="">Select Category</option>
                {categories.map((cat) => (
                  <option key={cat._id} value={cat.name}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Color Preference *</label>
              <input
                type="text"
                name="color"
                value={formData.color}
                onChange={(e) => {
                  const val = e.target.value.replace(/[^A-Za-z\s,]/g, "");
                  setFormData({ ...formData, color: val });
                }}
                placeholder="e.g. Pink, White, Red"
                maxLength={50}
                minLength={2}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>Material Preference (optional)</label>
            <input
              type="text"
              name="material"
              value={formData.material}
              onChange={(e) => {
                const val = e.target.value.replace(/[^A-Za-z\s,]/g, "");
                setFormData({ ...formData, material: val });
              }}
              placeholder="e.g. Satin, Velvet, Beads"
              maxLength={50}
            />
          </div>

          <div className="form-group">
            <label>Description *</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe your customization in detail..."
              maxLength={500}
              minLength={10}
              required
            />
            <p
              style={{
                fontSize: "12px",
                color: "#aaa",
                textAlign: "right",
                margin: "4px 0 0",
              }}
            >
              {formData.description.length}/500
            </p>
          </div>

          <div className="form-group">
            <label>Reference Photos (optional) 5 max</label>
            <div className="photo-preview-row">
              {photoPreviews.map((src, i) => (
                <div key={i} className="photo-thumb">
                  <img src={src} alt={`preview-${i}`} />
                  <button
                    type="button"
                    className="photo-delete-btn"
                    onClick={() => {
                      const newPhotos = photos.filter(
                        (_, index) => index !== i,
                      );
                      const newPreviews = photoPreviews.filter(
                        (_, index) => index !== i,
                      );
                      setPhotos(newPhotos);
                      setPhotoPreviews(newPreviews);
                    }}
                  >
                    ✕
                  </button>
                </div>
              ))}
              {photoPreviews.length < 5 && (
                <div
                  className="photo-add-btn"
                  onClick={() => document.getElementById("photoInput").click()}
                >
                  <span>📷</span>
                  <p>
                    {photoPreviews.length === 0 ? "Add Photo" : "Add Another"}
                  </p>
                </div>
              )}
            </div>
            <input
              id="photoInput"
              type="file"
              accept="image/*"
              multiple
              onChange={handlePhoto}
              style={{ display: "none" }}
            />
          </div>

          <button type="submit" className="customize-submit-btn">
            Submit Request
          </button>
        </form>
      </div>
    </div>
  );
}

export default CustomizePage;
