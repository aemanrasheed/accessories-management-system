import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import { FiArrowLeft, FiUpload } from "react-icons/fi";
import "../styles/ProductForm.css";

const AddProduct = () => {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [imagePreview, setImagePreview] = useState(null);
  const [submitting, setSubmitting] = useState(false);  
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    stock: "",
    material: "",
    description: "",
    image: null,
  });

  // Fetch categories from backend
  useEffect(() => {
    fetch(
      "https://accessories-management-system-production.up.railway.app/api/categories",
    )
      .then((res) => res.json())
      .then((data) => setCategories(data))
      .catch((err) => console.log(err));
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData({ ...formData, image: file });
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);

    try {
      const formDataToSend = new FormData();
      formDataToSend.append("name", formData.name);
      formDataToSend.append("category", formData.category);
      formDataToSend.append("price", formData.price);
      formDataToSend.append("stock", formData.stock);
      formDataToSend.append("material", formData.material);
      formDataToSend.append("description", formData.description);
      formDataToSend.append("handmade", true);
      if (formData.image) {
        formDataToSend.append("image", formData.image);
      }

      const response = await fetch(
        "https://accessories-management-system-production.up.railway.app/api/products",
        {
          method: "POST",
          body: formDataToSend,
        },
      );

      const data = await response.json();

      if (response.ok) {
        alert("Product added successfully!");
        navigate("/admin/products");
      } else {
        alert("Error: " + data.message);
      }
    } catch (error) {
      alert("Something went wrong!");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="productform-layout">
      <Sidebar />

      <main className="productform-main">
        {/* Top Bar */}
        <div className="productform-topbar">
          <button
            className="btn-back"
            onClick={() => navigate("/admin/products")}
          >
            <FiArrowLeft /> Back
          </button>
          <div>
            <h1>Add Product</h1>
            <p>Fill in the details to add a new product</p>
          </div>
        </div>

        {/* Form Card */}
        <div className="productform-card">
          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              {/* Product Name - no autocomplete */}
              <div className="form-group">
                <label>Product Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Pearl Bow"
                  autoComplete="off"
                  required
                />
              </div>

              {/* Category - fetched from backend */}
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
                      {cat.icon} {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Price */}
              <div className="form-group">
                <label>Price (Rs.) *</label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  placeholder="e.g. 350"
                  autoComplete="off"
                  required
                />
              </div>

              {/* Stock */}
              <div className="form-group">
                <label>Stock Quantity *</label>
                <input
                  type="number"
                  name="stock"
                  value={formData.stock}
                  onChange={handleChange}
                  placeholder="e.g. 10"
                  autoComplete="off"
                  required
                />
              </div>

              {/* Material - no autocomplete */}
              <div className="form-group">
                <label>Material</label>
                <input
                  type="text"
                  name="material"
                  value={formData.material}
                  onChange={handleChange}
                  placeholder="e.g. Satin, Velvet, Beads"
                  autoComplete="off"
                />
              </div>

              {/* Product Image - styled */}
              <div className="form-group">
                <label>Product Image</label>
                <label className="file-upload-box">
                  <input
                    type="file"
                    name="image"
                    accept="image/*"
                    onChange={handleImageChange}
                    style={{ display: "none" }}
                  />
                  {imagePreview ? (
                    <img
                      src={imagePreview}
                      alt="Preview"
                      className="file-upload-preview"
                    />
                  ) : (
                    <div className="file-upload-placeholder">
                      <FiUpload size={22} color="#ae6b6b" />
                      <span>Click to upload image</span>
                      <small>PNG, JPG, WEBP supported</small>
                    </div>
                  )}
                </label>
              </div>

              {/* Description - full width */}
              <div className="form-group full-width">
                <label>Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Write a short description of the product..."
                  autoComplete="off"
                />
              </div>
            </div>

            <div className="form-actions">
              <button
                type="button"
                className="btn-cancel"
                onClick={() => navigate("/admin/products")}
              >
                Cancel
              </button>
              <button type="submit" className="btn-save" disabled={submitting}>
                {submitting ? "Saving..." : "Save Product"}
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
};

export default AddProduct;
