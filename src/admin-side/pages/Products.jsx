import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import { FiSearch, FiPlus, FiEdit2, FiTrash2 } from "react-icons/fi";
import { FiShoppingBag, FiAlertTriangle } from "react-icons/fi";
import { BiCategory } from "react-icons/bi";
import "../styles/Products.css";

const Products = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = products.filter((p) => {
    const matchSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase());
    const matchCategory =
      activeCategory === "All" || p.category === activeCategory;
    return matchSearch && matchCategory;
  });

  const lowStockCount = products.filter((p) => Number(p.stock) === 0).length;

  // Fetch products
  useEffect(() => {
    fetch(
      "https://accessories-management-system-production.up.railway.app/api/products",
    )
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.log(err));
  }, []);

  // Fetch categories from backend
  useEffect(() => {
    fetch(
      "https://accessories-management-system-production.up.railway.app/api/categories",
    )
      .then((res) => res.json())
      .then((data) => setCategories(["All", ...data.map((c) => c.name)]))
      .catch((err) => console.log(err));
  }, []);

  // Delete product
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      try {
        const response = await fetch(
          `https://accessories-management-system-production.up.railway.app/api/products/${id}`,
          { method: "DELETE" },
        );
        if (response.ok) {
          setProducts(products.filter((p) => p._id !== id));
        } else {
          alert("Failed to delete product");
        }
      } catch (error) {
        alert("Something went wrong!");
      }
    }
  };

  // Toggle stock
  const handleToggle = async (product) => {
    const newStock = Number(product.stock) === 0 ? 10 : 0;

    setProducts(
      products.map((p) =>
        p._id === product._id ? { ...p, stock: newStock } : p,
      ),
    );

    try {
      const response = await fetch(
        `https://accessories-management-system-production.up.railway.app/api/products/${product._id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ stock: newStock }),
        },
      );

      if (!response.ok) {
        setProducts(
          products.map((p) =>
            p._id === product._id ? { ...p, stock: product.stock } : p,
          ),
        );
        alert("Failed to update stock");
      }
    } catch (error) {
      setProducts(
        products.map((p) =>
          p._id === product._id ? { ...p, stock: product.stock } : p,
        ),
      );
      alert("Something went wrong!");
    }
  };

  return (
    <div className="products-layout">
      <Sidebar />

      <main className="products-main page-animate">
        {/* Top Bar */}
        <div className="products-topbar">
          <div>
            <h1>Products</h1>
          </div>
        </div>

        {/* Stat Cards */}
        <div className="products-stat-row">
          <div className="products-stat-card">
            <div
              className="products-stat-icon"
              style={{ background: "#fdeef0" }}
            >
              <FiShoppingBag style={{ color: "#ae6b6b" }} />
            </div>
            <div>
              <h3>{products.length}</h3>
              <p>Total Products</p>
            </div>
          </div>

          <div className="products-stat-card">
            <div
              className="products-stat-icon"
              style={{ background: "#f5f0ff" }}
            >
              <BiCategory style={{ color: "#7c5cbf" }} />
            </div>
            <div>
              <h3>{categories.length > 0 ? categories.length - 1 : 0}</h3>
              <p>Categories</p>
            </div>
          </div>

          <div className="products-stat-card">
            <div
              className="products-stat-icon"
              style={{ background: "#fff4e0" }}
            >
              <FiAlertTriangle style={{ color: "#f0a500" }} />
            </div>
            <div>
              <h3>{lowStockCount}</h3>
              <p>Low Stock</p>
            </div>
          </div>
        </div>

        {/* Category Filters */}
        <div className="products-actions">
          <div className="category-filters">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`filter-btn ${activeCategory === cat ? "active" : ""}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Search + Add Row */}
        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            alignItems: "center",
            gap: "0.75rem",
            marginBottom: "1.5rem",
          }}
        >
          <div className="products-search">
            <FiSearch style={{ color: "#aaa" }} />
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <button
            className="btn-add"
            onClick={() => navigate("/admin/products/add")}
          >
            <FiPlus />
            Add Product
          </button>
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
                <th style={{ textAlign: "center" }}>Status</th>
                <th style={{ textAlign: "center" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan="6">
                    <div className="empty-state">No products found.</div>
                  </td>
                </tr>
              ) : (
                filtered.map((product, index) => {
                  const isInStock = Number(product.stock) > 0;
                  return (
                    <tr key={product._id}>
                      <td>{index + 1}</td>
                      <td>
                        <div className="product-name-cell">{product.name}</div>
                      </td>
                      <td>
                        <span className="badge-category">
                          {product.category}
                        </span>
                      </td>
                      <td>Rs. {product.price}</td>
                      <td>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: "8px",
                          }}
                        >
                          <div
                            onClick={() => handleToggle(product)}
                            style={{
                              width: "42px",
                              height: "22px",
                              borderRadius: "999px",
                              background: isInStock ? "#4caf50" : "#ccc",
                              cursor: "pointer",
                              position: "relative",
                              transition: "background 0.3s",
                              flexShrink: 0,
                            }}
                          >
                            <div
                              style={{
                                width: "16px",
                                height: "16px",
                                borderRadius: "50%",
                                background: "#fff",
                                position: "absolute",
                                top: "3px",
                                left: isInStock ? "23px" : "3px",
                                transition: "left 0.3s",
                              }}
                            />
                          </div>
                          <span
                            style={{
                              fontSize: "12px",
                              fontWeight: "600",
                              color: isInStock ? "#4caf50" : "#e74c3c",
                              minWidth: "80px",
                            }}
                          >
                            {isInStock ? "In Stock" : "Out of Stock"}
                          </span>
                        </div>
                      </td>
                      <td>
                        <div
                          className="action-btns"
                          style={{ justifyContent: "center" }}
                        >
                          <button
                            className="btn-edit"
                            onClick={() =>
                              navigate(`/admin/products/edit/${product._id}`)
                            }
                          >
                            <FiEdit2 /> Edit
                          </button>
                          <button
                            className="btn-delete"
                            onClick={() => handleDelete(product._id)}
                          >
                            <FiTrash2 /> Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
};

export default Products;
