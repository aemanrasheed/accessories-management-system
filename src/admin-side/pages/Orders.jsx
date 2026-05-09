import { useState } from "react";
import Sidebar from "../components/Sidebar";
import { FiSearch, FiPackage } from "react-icons/fi";
import { MdPendingActions, MdCheckCircle, MdLocalShipping } from "react-icons/md";
import "../styles/Orders.css";

const initialOrders = [
  { id: "#001", customer: "Sara K.", item: "Pearl Bow", amount: "Rs. 350", status: "Delivered", phone: "0300-1234567" },
  { id: "#002", customer: "Hina M.", item: "Beaded Bracelet", amount: "Rs. 500", status: "Confirmed", phone: "0301-2345678" },
  { id: "#003", customer: "Fatima R.", item: "Heart Locket", amount: "Rs. 800", status: "Pending", phone: "0302-3456789" },
  { id: "#004", customer: "Ayesha T.", item: "Star Phone Charm", amount: "Rs. 300", status: "Delivered", phone: "0303-4567890" },
  { id: "#005", customer: "Zara N.", item: "Pearl Bow", amount: "Rs. 350", status: "Pending", phone: "0304-5678901" },
  { id: "#006", customer: "Maryam A.", item: "Velvet Bow", amount: "Rs. 400", status: "Confirmed", phone: "0305-6789012" },
  { id: "#007", customer: "Noor F.", item: "Gold Bracelet", amount: "Rs. 700", status: "Pending", phone: "0306-7890123" },
];

const statusFlow = {
  "Pending": "Confirmed",
  "Confirmed": "Delivered",
  "Delivered": null,
};

const getBadgeClass = (status) => {
  if (status === "Pending") return "badge-pending";
  if (status === "Confirmed") return "badge-confirmed";
  if (status === "Delivered") return "badge-delivered";
};

const filters = ["All", "Pending", "Confirmed", "Delivered"];

const Orders = () => {
  const [orders, setOrders] = useState(initialOrders);
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered = orders.filter(o => {
    const matchSearch =
      o.customer.toLowerCase().includes(search.toLowerCase()) ||
      o.id.toLowerCase().includes(search.toLowerCase()) ||
      o.item.toLowerCase().includes(search.toLowerCase());
    const matchFilter = activeFilter === "All" || o.status === activeFilter;
    return matchSearch && matchFilter;
  });

  const handleUpdateStatus = (id) => {
    setOrders(orders.map(o => {
      if (o.id === id && statusFlow[o.status]) {
        return { ...o, status: statusFlow[o.status] };
      }
      return o;
    }));
  };

  const totalOrders = orders.length;
  const pendingCount = orders.filter(o => o.status === "Pending").length;
  const confirmedCount = orders.filter(o => o.status === "Confirmed").length;
  const deliveredCount = orders.filter(o => o.status === "Delivered").length;

  return (
    <div className="orders-layout">
      <Sidebar />

      <main className="orders-main page-animate">

        {/* Top Bar */}
        <div className="orders-topbar">
          <h1>Orders</h1>
        </div>

        {/* Stat Cards */}
        <div className="orders-stat-row">
          <div className="orders-stat-card">
            <div className="orders-stat-icon" style={{ background: "#e8f4fd" }}>
              <FiPackage style={{ color: "#3498db" }} />
            </div>
            <div>
              <h3>{totalOrders}</h3>
              <p>Total Orders</p>
            </div>
          </div>

          <div className="orders-stat-card">
            <div className="orders-stat-icon" style={{ background: "#fff4e0" }}>
              <MdPendingActions style={{ color: "#f0a500" }} />
            </div>
            <div>
              <h3>{pendingCount}</h3>
              <p>Pending</p>
            </div>
          </div>

          <div className="orders-stat-card">
            <div className="orders-stat-icon" style={{ background: "#f5f0ff" }}>
              <MdCheckCircle style={{ color: "#7c5cbf" }} />
            </div>
            <div>
              <h3>{confirmedCount}</h3>
              <p>Confirmed</p>
            </div>
          </div>

          <div className="orders-stat-card">
            <div className="orders-stat-icon" style={{ background: "#eafaf1" }}>
              <MdLocalShipping style={{ color: "#27ae60" }} />
            </div>
            <div>
              <h3>{deliveredCount}</h3>
              <p>Delivered</p>
            </div>
          </div>
        </div>

        {/* Actions Row */}
        <div className="orders-actions">
          <div className="orders-filters">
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

        {/* Table */}
        <div className="orders-card">
          <table className="orders-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Item</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Update Status</th>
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
                  <tr key={order.id}>
                    <td className="order-id">{order.id}</td>
                    <td>
                      <div className="order-customer">{order.customer}</div>
                      <div style={{ fontSize: "11px", color: "#aaa" }}>{order.phone}</div>
                    </td>
                    <td>{order.item}</td>
                    <td>{order.amount}</td>
                    <td>
                      <span className={getBadgeClass(order.status)}>
                        {order.status}
                      </span>
                    </td>
                    <td>
                      <button
                        className="btn-status"
                        onClick={() => handleUpdateStatus(order.id)}
                        disabled={!statusFlow[order.status]}
                      >
                        {statusFlow[order.status]
                          ? `Mark ${statusFlow[order.status]}`
                          : "Completed ✓"}
                      </button>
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