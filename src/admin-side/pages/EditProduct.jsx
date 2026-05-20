import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import { FiArrowLeft, FiUpload } from "react-icons/fi";
import "../styles/ProductForm.css";

const dummyProducts = [
  { id: 1, name: "Pearl Bow", category: "Bows", price: 350, stock: 2, material: "Satin", description: "", handmade: true },
  { id: 2, name: "Beaded Bracelet", category: "Bracelets", price: 500, stock: 15, material: "Beads", description: "", handmade: true },
  { id: 3, name: "Heart Locket", category: "Lockets", price: 800, stock: 1, material: "Metal", description: "", handmade: true },
  { id: 4, name: "Star Phone Charm", category: "Phone Charms", price: 300, stock: 3, material: "Clay", description: "", handmade: true },
  { id: 5, name: "Velvet Bow", category: "Bows", price: 400, stock: 10, material: "Velvet", description: "", handmade: true },
  { id: 6, name: "Gold Bracelet", category: "Bracelets", price: 700, stock: 8, material: "Gold Wire", description: "", handmade: true },
];

const EditProduct = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const product = dummyProducts.find(p => p.id === parseInt(id));

  const [categories, setCategories] = useState([]);
  const [imagePreview, setImagePreview] = useState(null);
  const [formData, setFormData] = useState(
    product || { name: "", category: "", price: "", stock: "", material: "", description: "", image: null }
  );

  // Fetch live categories from backend
  useEffect(() => {
    fetch("http://localhost:5000/api/categories")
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

  const handleSubmit = (e) => {
    e.preventDefault();
    // Will connect to backend later
    alert("Product updated successfully!");
    navigate("/admin/products");
  };

  return (
    <div className="productform-layout">
      <Sidebar />

      <main className="productform-main">

        {/* Top Bar */}
        <div className="productform-topbar">
          <button className="btn-back" onClick={() => navigate("/admin/products")}>
            <FiArrowLeft /> Back
          </button>
          <div>
            <h1>Edit Product</h1>
            <p>Update the product details</p>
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

              {/* Product Image Upload Container */}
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
              <button type="submit" className="btn-save">
                Update Product
              </button>
            </div>

          </form>
        </div>

      </main>
    </div>
  );
};

export default EditProduct;