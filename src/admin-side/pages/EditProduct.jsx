import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import { FiArrowLeft, FiUpload } from "react-icons/fi";
import "../styles/ProductForm.css";

const EditProduct = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [categories, setCategories] = useState([]);
  const [imagePreview, setImagePreview] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    stock: "",
    material: "",
    description: "",
    image: null,
  });

  // ADDED: fetch real product data from backend and pre-fill form
  useEffect(() => {
    fetch(
      `https://accessories-management-system-production.up.railway.app/api/products/${id}`,
    )
      .then((res) => res.json())
      .then((data) => {
        setFormData({
          name: data.name || "",
          category: data.category || "",
          price: data.price || "",
          stock: data.stock || "",
          material: data.material || "",
          description: data.description || "",
          image: null, // new image only if admin uploads one
        });
        setImagePreview(data.image || null);
      })
      .catch((err) => console.log(err));
  }, [id]);

  // fetch categories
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

  // CHANGED: actually sends updated data to backend
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = new FormData();
      data.append("name", formData.name);
      data.append("category", formData.category);
      data.append("price", formData.price);
      data.append("stock", formData.stock);
      data.append("material", formData.material);
      data.append("description", formData.description);
      if (formData.image) {
        data.append("image", formData.image); // only append if new image selected
      }

      const response = await fetch(
        `https://accessories-management-system-production.up.railway.app/api/products/${id}`,
        {
          method: "PUT",
          body: data,
        },
      );

      if (response.ok) {
        alert("Product updated successfully!");
        navigate("/admin/products");
      } else {
        alert("Something went wrong!");
      }
    } catch (error) {
      alert("Something went wrong!");
    }
  };

  return (
    <div className="productform-layout">
      <Sidebar />

      <main className="productform-main">
        <div className="productform-topbar">
          <button
            className="btn-back"
            onClick={() => navigate("/admin/products")}
          >
            <FiArrowLeft /> Back
          </button>
          <div>
            <h1>Edit Product</h1>
            <p>Update the product details</p>
          </div>
        </div>

        <div className="productform-card">
          <form onSubmit={handleSubmit}>
            <div className="form-grid">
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
