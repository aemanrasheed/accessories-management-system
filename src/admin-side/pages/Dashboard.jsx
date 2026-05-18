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

  // State for real data
  const [totalProducts, setTotalProducts] = useState(0);
  const [outOfStockItems, setOutOfStockItems] = useState([]);
  const [loading, setLoading] = useState(true);

  // Hardcoded for now (no backend routes yet)
  const totalOrders = 128;
  const totalCustomers = 56;

  const recentOrders = [
    { id: "#001", customer: "Sara K.", item: "Pearl Bow", status: "Delivered", amount: "Rs. 350", date: "May 1, 2026" },
    { id: "#002", customer: "Hina M.", item: "Beaded Bracelet", status: "Confirmed", amount: "Rs. 500", date: "May 3, 2026" },
    { id: "#003", customer: "Fatima R.", item: "Heart Locket", status: "Pending", amount: "Rs. 800", date: "May 5, 2026" },
    { id: "#004", customer: "Ayesha T.", item: "Star Phone Charm", status: "Delivered", amount: "Rs. 300", date: "May 7, 2026" },
    { id: "#005", customer: "Zara N.", item: "Pearl Bow", status: "Pending", amount: "Rs. 350", date: "May 9, 2026" },
  ];

  // Fetch products from backend
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/products");
        const data = await response.json();

        setTotalProducts(data.length);

        // Filter out of stock products (stock === 0)
        const outOfStock = data
          .filter((product) => Number(product.stock) === 0)
          .map((product) => ({
            name: product.name,
            category: product.category,
          }));

        setOutOfStockItems(outOfStock);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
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
            <StatCard icon={<FiPackage />} label="Total Orders" value={totalOrders} bgColor="#e8f4fd" />
          </div>
          <div onClick={() => navigate("/admin/customers")} style={{ cursor: "pointer" }}>
            <StatCard icon={<FiUsers />} label="Total Customers" value={totalCustomers} bgColor="#eafaf1" />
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
                  <th>Item</th>
                  <th>Amount</th>
                  <th style={{ textAlign: "center" }}>Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order) => (
                  <tr key={order.id}>
                    <td style={{ color: "#ae6b6b", fontWeight: "600" }}>{order.id}</td>
                    <td>{order.customer}</td>
                    <td>{order.item}</td>
                    <td>{order.amount}</td>
                    <td style={{ color: "#aaa", fontSize: "12px", textAlign: "center" }}>
                      {order.date}
                    </td>
                    <td>
                      <span className={getBadgeClass(order.status)}>
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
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