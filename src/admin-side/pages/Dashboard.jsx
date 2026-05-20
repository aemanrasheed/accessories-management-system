import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import StatCard from "../components/StatCard";
import "../styles/Dashboard.css";
import { FiSearch, FiShoppingBag, FiPackage, FiUsers, FiAlertTriangle } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

const getBadgeClass = (status) => {
  if (status === "Pending") return "badge badge-pending";
  if (status === "Confirmed") return "badge badge-confirmed";
  if (status === "Delivered") return "badge badge-delivered";
};

const Dashboard = () => {
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long", year: "numeric", month: "long", day: "numeric"
  });
  const navigate = useNavigate();

  // --- Your Existing States ---
  const [totalProducts, setTotalProducts] = useState(0);
  const [totalOrders, setTotalOrders] = useState(0);
  const [totalCustomers, setTotalCustomers] = useState(0);
  const [outOfStockItems, setOutOfStockItems] = useState([]);
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // --- NEW: Change Credentials Modal States ---
  const [adminName, setAdminName] = useState("Umaira");
  const [showModal, setShowModal] = useState(false);
  const [username, setUsername] = useState(adminName);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState({ type: "", text: "" });

  // Fetch products
  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then((res) => res.json())
      .then((data) => {
        setTotalProducts(data.length);
        const outOfStock = data
          .filter((product) => Number(product.stock) === 0)
          .map((product) => ({
            name: product.name,
            category: product.category,
          }));
        setOutOfStockItems(outOfStock);
      })
      .catch((err) => console.error("Error fetching products:", err));
  }, []);

  // Fetch orders + count unique customers by whatsapp
  useEffect(() => {
    fetch("http://localhost:5000/api/orders")
      .then((res) => res.json())
      .then((data) => {
        setTotalOrders(data.length);

        // Count unique customers by whatsapp number
        const uniqueCustomers = new Set(data.map((order) => order.whatsapp));
        setTotalCustomers(uniqueCustomers.size);

        // Sort by date and get last 10
        const sorted = [...data].sort((a, b) =>
          new Date(b.createdAt) - new Date(a.createdAt)
        );
        setRecentOrders(sorted.slice(0, 10));
      })
      .catch((err) => console.error("Error fetching orders:", err))
      .finally(() => setLoading(false));
  }, []);

  // --- NEW: Form Submit Handler for Updating Credentials ---
  const handleUpdateCredentials = async (e) => {
    e.preventDefault();
    
    if (password && password !== confirmPassword) {
      setMessage({ type: "error", text: "Passwords do not match!" });
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/api/products/update-credentials", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage({ type: "success", text: "Credentials updated successfully!" });
        setAdminName(username); // Dynamically update the layout header badge name string
        setTimeout(() => {
          setShowModal(false);
          setPassword("");
          setConfirmPassword("");
          setMessage({ type: "", text: "" });
        }, 1500);
      } else {
        setMessage({ type: "error", text: data.message || "Something went wrong." });
      }
    } catch (error) {
      setMessage({ type: "error", text: "Failed to reach server. Try again." });
    }
  };

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="dashboard-main page-animate">

        {/* Top Bar Section */}
        <div className="dashboard-topbar">
          <div>
            <h1>Dashboard</h1>
            <p>{today}</p>
          </div>

          <div className="topbar-right">
            {/* Added style flex wrapper properties to keep alignment fully inline with settings toggle wheel */}
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <div className="topbar-welcome">
                <span>Welcome back,</span>
                <strong> {adminName}</strong>
              </div>
              
              {/* Settings gear action item button element */}
              <button 
                onClick={() => setShowModal(true)}
                style={{ 
                  background: "none", 
                  border: "none", 
                  cursor: "pointer", 
                  fontSize: "18px", 
                  display: "flex", 
                  alignItems: "center",
                  padding: "4px"
                }}
                title="Change Credentials"
              >
                ⚙️
              </button>
            </div>
          </div>
        </div>

        {/* Stat Cards Row */}
        <div className="stat-cards-row">
          <div onClick={() => navigate("/admin/products")} style={{ cursor: "pointer" }}>
            <StatCard
              icon={<FiShoppingBag />}
              label="Total Products"
              value={loading ? "..." : totalProducts}
              bgColor="#fdeef0"
            />
          </div>
          <div onClick={() => navigate("/admin/orders")} style={{ cursor: "pointer" }}>
            <StatCard
              icon={<FiPackage />}
              label="Total Orders"
              value={loading ? "..." : totalOrders}
              bgColor="#e8f4fd"
            />
          </div>
          <div onClick={() => navigate("/admin/customers")} style={{ cursor: "pointer" }}>
            <StatCard
              icon={<FiUsers />}
              label="Total Customers"
              value={loading ? "..." : totalCustomers}
              bgColor="#eafaf1"
            />
          </div>
          <div onClick={() => navigate("/admin/inventory")} style={{ cursor: "pointer" }}>
            <StatCard
              icon={<FiAlertTriangle />}
              label="Out of Stock"
              value={loading ? "..." : outOfStockItems.length}
              bgColor="#fff4e0"
            />
          </div>
        </div>

        {/* Bottom Data Row */}
        <div className="dashboard-bottom-row">

          {/* Recent Orders Section Table */}
          <div className="dashboard-card">
            <h2>Recent Orders</h2>
            <table className="orders-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Total</th>
                  <th style={{ textAlign: "center" }}>Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.length === 0 ? (
                  <tr>
                    <td colSpan="5" style={{ textAlign: "center", color: "#aaa", padding: "2rem" }}>
                      No orders found.
                    </td>
                  </tr>
                ) : (
                  recentOrders.map((order) => (
                    <tr key={order._id}>
                      <td style={{ color: "#ae6b6b", fontWeight: "600" }}>
                        #{order._id.slice(-5)}
                      </td>
                      <td>{order.customerName}</td>
                      <td>Rs. {order.total}</td>
                      <td style={{ color: "#aaa", fontSize: "12px", textAlign: "center" }}>
                        {order.createdAt
                          ? new Date(order.createdAt).toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            })
                          : "N/A"}
                      </td>
                      <td>
                        <span className={getBadgeClass(order.status)}>
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Out of Stock Side Pane List */}
          <div className="dashboard-card">
            <h2>🚫 Out of Stock</h2>
            {loading ? (
              <p style={{ color: "#aaa", fontSize: "14px" }}>Loading...</p>
            ) : outOfStockItems.length === 0 ? (
              <p style={{ color: "#aaa", fontSize: "14px" }}>No out of stock items 🎉</p>
            ) : (
              <div className="low-stock-list">
                {outOfStockItems.map((item) => (
                  <div className="low-stock-item" key={item.name}>
                    <div>
                      <div className="item-name">{item.name}</div>
                      <div className="item-category">{item.category}</div>
                    </div>
                    <div style={{
                      background: "#fdeef0",
                      color: "#e74c3c",
                      fontSize: "11px",
                      fontWeight: "600",
                      padding: "4px 10px",
                      borderRadius: "10px"
                    }}>
                      Out of Stock
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      </main>

      {/* ==================================================== */}
      {/* NEW: CHANGE CREDENTIALS MODAL LIGHTBOX OVERLAY      */}
      {/* ==================================================== */}
      {showModal && (
        <div style={{ position: "fixed", top: 0, left: 0, width: "100vw", height: "100vh", backgroundColor: "rgba(0,0,0,0.4)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100000 }}>
          <div style={{ backgroundColor: "white", padding: "2.5rem", borderRadius: "16px", width: "400px", boxShadow: "0 8px 30px rgba(0,0,0,0.15)" }}>
            
            <h3 style={{ margin: "0 0 1.5rem", color: "#ae6b6b", fontSize: "20px", fontWeight: "700" }}>Change Credentials</h3>
            
            {message.text && (
              <div style={{ padding: "10px", borderRadius: "8px", marginBottom: "1rem", fontSize: "13px", fontWeight: "600", textAlign: "center", backgroundColor: message.type === "success" ? "#eafaf1" : "#fff0f0", color: message.type === "success" ? "#27ae60" : "#ae6b6b" }}>
                {message.text}
              </div>
            )}

            <form onSubmit={handleUpdateCredentials}>
              <div style={{ marginBottom: "1.25rem" }}>
                <label style={{ display: "block", fontSize: "12px", color: "#888", fontWeight: "600", marginBottom: "6px", textTransform: "uppercase" }}>Admin Name</label>
                <input 
                  type="text" 
                  value={username} 
                  onChange={(e) => setUsername(e.target.value)} 
                  required 
                  style={{ width: "100%", padding: "10px 14px", border: "1px solid #f5eeee", borderRadius: "8px", outline: "none", fontSize: "14px", color: "#333", boxSizing: "border-box" }}
                />
              </div>

              <div style={{ marginBottom: "1.25rem" }}>
                <label style={{ display: "block", fontSize: "12px", color: "#888", fontWeight: "600", marginBottom: "6px", textTransform: "uppercase" }}>New Password</label>
                <input 
                  type="password" 
                  placeholder="Leave blank to keep current" 
                  value={password} 
                  onChange={(e) => setPassword(e.target.value)} 
                  style={{ width: "100%", padding: "10px 14px", border: "1px solid #f5eeee", borderRadius: "8px", outline: "none", fontSize: "14px", color: "#333", boxSizing: "border-box" }}
                />
              </div>

              <div style={{ marginBottom: "1.5rem" }}>
                <label style={{ display: "block", fontSize: "12px", color: "#888", fontWeight: "600", marginBottom: "6px", textTransform: "uppercase" }}>Confirm New Password</label>
                <input 
                  type="password" 
                  placeholder="Confirm new password" 
                  value={confirmPassword} 
                  onChange={(e) => setConfirmPassword(e.target.value)} 
                  style={{ width: "100%", padding: "10px 14px", border: "1px solid #f5eeee", borderRadius: "8px", outline: "none", fontSize: "14px", color: "#333", boxSizing: "border-box" }}
                />
              </div>

              <div style={{ display: "flex", gap: "12px", justifyContent: "flex-end" }}>
                <button 
                  type="button" 
                  onClick={() => { setShowModal(false); setMessage({ type: "", text: "" }); }}
                  style={{ background: "#f9f4f4", border: "none", padding: "10px 18px", borderRadius: "8px", color: "#aaa", fontSize: "13px", fontWeight: "600", cursor: "pointer" }}
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  style={{ background: "#ae6b6b", border: "none", padding: "10px 22px", borderRadius: "8px", color: "white", fontSize: "13px", fontWeight: "600", cursor: "pointer", boxShadow: "0 4px 12px rgba(174,107,107,0.2)" }}
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;