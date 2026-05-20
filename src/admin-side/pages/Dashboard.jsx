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

  const [totalProducts, setTotalProducts] = useState(0);
  const [totalOrders, setTotalOrders] = useState(0);
  const [totalCustomers, setTotalCustomers] = useState(0);
  const [outOfStockItems, setOutOfStockItems] = useState([]);
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);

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

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="dashboard-main page-animate">

        {/* Top Bar */}
        <div className="dashboard-topbar">
          <div>
            <h1>Dashboard</h1>
            <p>{today}</p>
          </div>
          <div className="topbar-search">
            <FiSearch style={{ color: "#aaa", fontSize: "16px" }} />
            <input type="text" placeholder="Search..." />
          </div>
          <div className="topbar-right">
            <div className="topbar-welcome">
              <span>Welcome back,</span>
              <strong> Humaira</strong>
            </div>
          </div>
        </div>

        {/* Stat Cards */}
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

        {/* Bottom Row */}
        <div className="dashboard-bottom-row">

          {/* Recent Orders */}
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

          {/* Out of Stock */}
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
    </div>
  );
};

export default Dashboard;