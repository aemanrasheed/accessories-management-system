import { useState, useEffect } from "react"; // ADDED useEffect
import Sidebar from "../components/Sidebar";
import { FiSearch, FiPackage } from "react-icons/fi";
import { MdPendingActions, MdCheckCircle, MdLocalShipping } from "react-icons/md";
import "../styles/Orders.css";

const getBadgeClass = (status) => {
  if (status === "Pending") return "badge-pending";
  if (status === "Confirmed") return "badge-confirmed";
  if (status === "Delivered") return "badge-delivered";
};

const getSelectClass = (status) => {
  if (status === "Pending") return "status-select status-select-pending";
  if (status === "Confirmed") return "status-select status-select-confirmed";
  if (status === "Delivered") return "status-select status-select-delivered";
};

const filters = ["All", "Pending", "Confirmed", "Delivered"];

const Orders = () => {
  // CHANGED: empty array instead of hardcoded orders
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");

  // ADDED: fetch orders from backend when page loads
  useEffect(() => {
    fetch('http://localhost:5000/api/orders')
      .then(res => res.json())
      .then(data => setOrders(data))
      .catch(err => console.log(err))
  }, [])

  const filtered = orders.filter((o) => {
    const matchSearch =
      o.customerName.toLowerCase().includes(search.toLowerCase()) ||
      o._id.toLowerCase().includes(search.toLowerCase())
    const matchFilter = activeFilter === "All" || o.status === activeFilter;
    return matchSearch && matchFilter;
  });

  // CHANGED: updates status in backend
  const handleStatusChange = async (id, newStatus) => {
    try {
      await fetch(`http://localhost:5000/api/orders/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      })
      setOrders(orders.map((o) =>
        o._id === id ? { ...o, status: newStatus } : o
      ))
    } catch (error) {
      alert('Something went wrong!')
    }
  };

  const totalOrders = orders.length;
  const pendingCount = orders.filter((o) => o.status === "Pending").length;
  const confirmedCount = orders.filter((o) => o.status === "Confirmed").length;
  const deliveredCount = orders.filter((o) => o.status === "Delivered").length;

  return (
    <div className="orders-layout">
      <Sidebar />

      <main className="orders-main page-animate">

        <div className="orders-topbar">
          <h1>Orders</h1>
        </div>

        <div className="orders-stat-row">
          <div className="orders-stat-card">
            <div className="orders-stat-icon" style={{ background: "#e8f4fd" }}>
              <FiPackage style={{ color: "#3498db" }} />
            </div>
            <div><h3>{totalOrders}</h3><p>Total Orders</p></div>
          </div>
          <div className="orders-stat-card">
            <div className="orders-stat-icon" style={{ background: "#fff4e0" }}>
              <MdPendingActions style={{ color: "#f0a500" }} />
            </div>
            <div><h3>{pendingCount}</h3><p>Pending</p></div>
          </div>
          <div className="orders-stat-card">
            <div className="orders-stat-icon" style={{ background: "#f5f0ff" }}>
              <MdCheckCircle style={{ color: "#7c5cbf" }} />
            </div>
            <div><h3>{confirmedCount}</h3><p>Confirmed</p></div>
          </div>
          <div className="orders-stat-card">
            <div className="orders-stat-icon" style={{ background: "#eafaf1" }}>
              <MdLocalShipping style={{ color: "#27ae60" }} />
            </div>
            <div><h3>{deliveredCount}</h3><p>Delivered</p></div>
          </div>
        </div>

        <div className="orders-actions">
          <div className="orders-filters">
            {filters.map((f) => (
              <button
                key={f}
                className={`filter-btn ${activeFilter === f ? "active" : ""}`}
                onClick={() => setActiveFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>
          <div className="orders-actions-right">
            <div className="orders-search">
              <FiSearch style={{ color: "#aaa" }} />
              <input
                type="text"
                placeholder="Search orders..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
        </div>

        <div className="orders-card">
          <table className="orders-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Items</th>
                <th>Total</th>
                <th>Status</th>
                <th style={{ textAlign: "center" }}>Update Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan="6">
                    <div className="empty-state">No orders found.</div>
                  </td>
                </tr>
              ) : (
                filtered.map((order) => (
                  <tr key={order._id}>
                    {/* CHANGED: using _id and slicing to show short id */}
                    <td className="order-id">#{order._id.slice(-5)}</td>
                    <td>
                      {/* CHANGED: customerName instead of customer */}
                      <div className="order-customer">{order.customerName}</div>
                      <div style={{ fontSize: "11px", color: "#aaa" }}>{order.whatsapp}</div>
                      <div style={{ fontSize: "11px", color: "#aaa" }}>{order.city}</div>
                    </td>
                    <td>
                      {/* CHANGED: showing all items */}
                      {order.items.map((item, index) => (
                        <div key={index}>{item.name} x {item.quantity}</div>
                      ))}
                    </td>
                    {/* CHANGED: showing total from database */}
                    <td>Rs. {order.total}</td>
                    <td>
                      <span className={getBadgeClass(order.status)}>
                        {order.status}
                      </span>
                    </td>
                    <td
                      style={{ textAlign: "center" }}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <select
                        className={getSelectClass(order.status)}
                        value={order.status}
                        // CHANGED: passing _id instead of id
                        onChange={(e) => handleStatusChange(order._id, e.target.value)}
                      >
                        <option value="Pending">Pending</option>
                        <option value="Confirmed">Confirmed</option>
                        <option value="Delivered">Delivered</option>
                      </select>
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

export default Orders;