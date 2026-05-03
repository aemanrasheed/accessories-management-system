import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import { FiSearch, FiPlus, FiEdit2, FiTrash2 } from "react-icons/fi";
import { FiShoppingBag, FiAlertTriangle } from "react-icons/fi";
import { BiCategory } from "react-icons/bi";
import "../styles/Products.css";

const initialProducts = [
  { id: 1, name: "Pearl Bow", category: "Bows", price: 350, stock: 2, material: "Satin", handmade: true },
  { id: 2, name: "Beaded Bracelet", category: "Bracelets", price: 500, stock: 15, material: "Beads", handmade: true },
  { id: 3, name: "Heart Locket", category: "Lockets", price: 800, stock: 1, material: "Metal", handmade: true },
  { id: 4, name: "Star Phone Charm", category: "Phone Charms", price: 300, stock: 3, material: "Clay", handmade: true },
  { id: 5, name: "Velvet Bow", category: "Bows", price: 400, stock: 10, material: "Velvet", handmade: true },
  { id: 6, name: "Gold Bracelet", category: "Bracelets", price: 700, stock: 8, material: "Gold Wire", handmade: true },
];

const categories = ["All", "Bows", "Bracelets", "Lockets", "Phone Charms"];

const Products = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState(initialProducts);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = products.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase());
    const matchCategory = activeCategory === "All" || p.category === activeCategory;
    return matchSearch && matchCategory;
  });

  const lowStockCount = products.filter(p => p.stock <= 3).length;

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      setProducts(products.filter(p => p.id !== id));
    }
  };

  return (
    <div className="products-layout">
      <Sidebar />

      <main className="products-main">

        {/* Top Bar */}
        <div className="products-topbar">
          <div>
            <h1>Products</h1>
            <p>Manage your handmade products</p>
          </div>
        </div>

        {/* Stat Cards */}
        <div className="products-stat-row">
          <div className="products-stat-card">
            <div className="products-stat-icon" style={{ background: "#fdeef0" }}>
              <FiShoppingBag style={{ color: "#ae6b6b" }} />
            </div>
            <div>
              <h3>{products.length}</h3>
              <p>Total Products</p>
            </div>
          </div>

          <div className="products-stat-card">
            <div className="products-stat-icon" style={{ background: "#f5f0ff" }}>
              <BiCategory style={{ color: "#7c5cbf" }} />
            </div>
            <div>
              <h3>4</h3>
              <p>Categories</p>
            </div>
          </div>

          <div className="products-stat-card">
            <div className="products-stat-icon" style={{ background: "#fff4e0" }}>
              <FiAlertTriangle style={{ color: "#f0a500" }} />
            </div>
            <div>
              <h3>{lowStockCount}</h3>
              <p>Low Stock</p>
            </div>
          </div>
        </div>

        {/* Actions Row */}
        <div className="products-actions">

          {/* Category Filter */}
          <div className="category-filters">
            {categories.map(cat => (
              <button
                key={cat}
                className={`filter-btn ${activeCategory === cat ? "active" : ""}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Right side: Search + Add */}
          <div className="products-actions-right">
            <div className="products-search">
              <FiSearch style={{ color: "#aaa" }} />
              <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <button className="btn-add" onClick={() => navigate("/admin/products/add")}>
              <FiPlus />
              Add Product
            </button>
          </div>

        </div>

        {/* Table */}
        <div className="products-card">
          <table className="products-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Product</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Handmade</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan="7">
                    <div className="empty-state">No products found.</div>
                  </td>
                </tr>
              ) : (
                filtered.map((product, index) => (
                  <tr key={product.id}>
                    <td>{index + 1}</td>
                    <td>
                      <div className="product-name-cell">{product.name}</div>
                      <div className="product-material">{product.material}</div>
                    </td>
                    <td>
                      <span className="badge-category">{product.category}</span>
                    </td>
                    <td>Rs. {product.price}</td>
                    <td>
                      <span className={product.stock <= 3 ? "stock-low" : "stock-ok"}>
                        {product.stock} {product.stock <= 3 ? "⚠️" : ""}
                      </span>
                    </td>
                    <td>
                      {product.handmade && (
                        <span className="badge-handmade">Handmade</span>
                      )}
                    </td>
                    <td>
                      <div className="action-btns">
                        <button
                          className="btn-edit"
                          onClick={() => navigate(`/admin/products/edit/${product.id}`)}
                        >
                          <FiEdit2 /> Edit
                        </button>
                        <button
                          className="btn-delete"
                          onClick={() => handleDelete(product.id)}
                        >
                          <FiTrash2 /> Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

      </main>
    </div>
  );
};

export default Products;