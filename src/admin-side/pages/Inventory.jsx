import { useState } from "react";
import Sidebar from "../components/Sidebar";
import { FiSearch, FiShoppingBag, FiAlertTriangle } from "react-icons/fi";
import { MdCheckCircle, MdCancel } from "react-icons/md";
import "../styles/Inventory.css";

const initialInventory = [
  { id: 1, name: "Pearl Bow", category: "Bows", stock: 2, maxStock: 20 },
  { id: 2, name: "Beaded Bracelet", category: "Bracelets", stock: 15, maxStock: 20 },
  { id: 3, name: "Heart Locket", category: "Lockets", stock: 1, maxStock: 20 },
  { id: 4, name: "Star Phone Charm", category: "Phone Charms", stock: 3, maxStock: 20 },
  { id: 5, name: "Velvet Bow", category: "Bows", stock: 10, maxStock: 20 },
  { id: 6, name: "Gold Bracelet", category: "Bracelets", stock: 0, maxStock: 20 },
];

const getStockStatus = (stock) => {
  if (stock === 0) return { label: "Out of Stock", className: "badge-out-of-stock", color: "#e74c3c" };
  if (stock <= 3) return { label: "Low Stock", className: "badge-low-stock", color: "#f0a500" };
  return { label: "In Stock", className: "badge-in-stock", color: "#27ae60" };
};

const filters = ["All", "In Stock", "Low Stock", "Out of Stock"];

const Inventory = () => {
  const [inventory, setInventory] = useState(initialInventory);
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [stockInputs, setStockInputs] = useState({});

  const filtered = inventory.filter(item => {
    const matchSearch = item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.category.toLowerCase().includes(search.toLowerCase());
    const status = getStockStatus(item.stock).label;
    const matchFilter = activeFilter === "All" || status === activeFilter;
    return matchSearch && matchFilter;
  });

  const totalProducts = inventory.length;
  const inStockCount = inventory.filter(i => i.stock > 3).length;
  const lowStockCount = inventory.filter(i => i.stock > 0 && i.stock <= 3).length;
  const outOfStockCount = inventory.filter(i => i.stock === 0).length;

  const handleStockInputChange = (id, value) => {
    setStockInputs({ ...stockInputs, [id]: value });
  };

  const handleUpdateStock = (id) => {
    const newStock = parseInt(stockInputs[id]);
    if (isNaN(newStock) || newStock < 0) {
      alert("Please enter a valid stock number!");
      return;
    }
    setInventory(inventory.map(item =>
      item.id === id ? { ...item, stock: newStock } : item
    ));
    setStockInputs({ ...stockInputs, [id]: "" });
  };

  return (
    <div className="inventory-layout">
      <Sidebar />

      <main className="inventory-main page-animate">

        {/* Top Bar */}
        <div className="inventory-topbar">
          <h1>Inventory</h1>
        </div>

        {/* Stat Cards */}
        <div className="inventory-stat-row">
          <div className="inventory-stat-card">
            <div className="inventory-stat-icon" style={{ background: "#fdeef0" }}>
              <FiShoppingBag style={{ color: "#ae6b6b" }} />
            </div>
            <div>
              <h3>{totalProducts}</h3>
              <p>Total Products</p>
            </div>
          </div>

          <div className="inventory-stat-card">
            <div className="inventory-stat-icon" style={{ background: "#eafaf1" }}>
              <MdCheckCircle style={{ color: "#27ae60" }} />
            </div>
            <div>
              <h3>{inStockCount}</h3>
              <p>In Stock</p>
            </div>
          </div>

          <div className="inventory-stat-card">
            <div className="inventory-stat-icon" style={{ background: "#fff4e0" }}>
              <FiAlertTriangle style={{ color: "#f0a500" }} />
            </div>
            <div>
              <h3>{lowStockCount}</h3>
              <p>Low Stock</p>
            </div>
          </div>

          <div className="inventory-stat-card">
            <div className="inventory-stat-icon" style={{ background: "#fdeef0" }}>
              <MdCancel style={{ color: "#e74c3c" }} />
            </div>
            <div>
              <h3>{outOfStockCount}</h3>
              <p>Out of Stock</p>
            </div>
          </div>
        </div>

        {/* Actions Row */}
        <div className="inventory-actions">
          <div className="inventory-filters">
            {filters.map(f => (
              <button
                key={f}
                className={`filter-btn ${activeFilter === f ? "active" : ""}`}
                onClick={() => setActiveFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>
          <div className="inventory-search">
            <FiSearch style={{ color: "#aaa" }} />
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* Table */}
        <div className="inventory-card">
          <table className="inventory-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Product</th>
                <th>Category</th>
                <th>Stock Level</th>
                <th>Status</th>
                <th>Update Stock</th>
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
                filtered.map((item, index) => {
                  const status = getStockStatus(item.stock);
                  const percentage = Math.min((item.stock / item.maxStock) * 100, 100);
                  return (
                    <tr key={item.id}>
                      <td>{index + 1}</td>
                      <td className="inventory-product-name">{item.name}</td>
                      <td>
                        <span className="badge-category">{item.category}</span>
                      </td>
                      <td>
                        <div className="stock-bar-wrapper">
                          <div className="stock-bar">
                            <div
                              className="stock-bar-fill"
                              style={{
                                width: `${percentage}%`,
                                background: status.color
                              }}
                            />
                          </div>
                          <span className="stock-number" style={{ color: status.color }}>
                            {item.stock}
                          </span>
                        </div>
                      </td>
                      <td>
                        <span className={status.className}>{status.label}</span>
                      </td>
                      <td>
                        <div className="stock-update">
                          <input
                            type="number"
                            placeholder="qty"
                            value={stockInputs[item.id] || ""}
                            onChange={(e) => handleStockInputChange(item.id, e.target.value)}
                          />
                          <button
                            className="btn-update-stock"
                            onClick={() => handleUpdateStock(item.id)}
                          >
                            Update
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

export default Inventory;