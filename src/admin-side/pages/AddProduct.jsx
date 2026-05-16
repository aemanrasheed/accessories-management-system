import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import { FiArrowLeft } from "react-icons/fi";
import "../styles/ProductForm.css";

const AddProduct = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    stock: "",
    material: "",
    description: "",
    image: null,
    handmade: true,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Submit fired!"); // ADD THIS

    try {
      const formDataToSend = new FormData();
      formDataToSend.append("name", formData.name);
      formDataToSend.append("category", formData.category);
      formDataToSend.append("price", formData.price);
      formDataToSend.append("stock", formData.stock);
      formDataToSend.append("material", formData.material);
      formDataToSend.append("description", formData.description);
      formDataToSend.append("handmade", formData.handmade);
      if (formData.image) {
        formDataToSend.append("image", formData.image);
      }

      const response = await fetch("http://localhost:5000/api/products", {
        method: "POST",
        body: formDataToSend,
      });

      const data = await response.json();

      if (response.ok) {
        alert("Product added successfully!");
        navigate("/admin/products");
      } else {
        alert("Error: " + data.message);
      }
    } catch (error) {
      alert("Something went wrong!");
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
              <div className="form-group">
                <label>Product Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Pearl Bow"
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
                <label>Price (Rs.) *</label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  placeholder="e.g. 350"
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
                />
              </div>

              <div className="form-group">
                <label>Product Image</label>
                <input
                  type="file"
                  name="image"
                  accept="image/*"
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      image: e.target.files[0],
                    })
                  }
                />
              </div>

              <div className="form-group">
                <label>Handmade</label>
                <div className="checkbox-group">
                  <input
                    type="checkbox"
                    name="handmade"
                    id="handmade"
                    checked={formData.handmade}
                    onChange={handleChange}
                  />
                  <label htmlFor="handmade">This is a handmade product</label>
                </div>
              </div>

              <div className="form-group full-width">
                <label>Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Write a short description of the product..."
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
                Save Product
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
};

export default AddProduct;
