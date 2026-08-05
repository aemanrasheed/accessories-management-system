import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import { FiSearch, FiPackage, FiTrash2 } from "react-icons/fi";
import {
  MdPendingActions,
  MdCheckCircle,
  MdLocalShipping,
} from "react-icons/md";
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

const getOrderTypeBadge = (type) => {
  if (type === "Custom")
    return {
      label: "Custom",
      style: { background: "#fdeef0", color: "#ae6b6b" },
    };
  return {
    label: "Standard",
    style: { background: "#f5f0ff", color: "#7c5cbf" },
  };
};

const filters = ["All", "Pending", "Confirmed", "Delivered"];

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const navigate = useNavigate();

  useEffect(() => {
    fetch(
      "https://accessories-management-system-production.up.railway.app/api/orders",
    )
      .then((res) => res.json())
      .then((data) => setOrders(data))
      .catch((err) => console.log(err));
  }, []);

  const filtered = orders.filter((o) => {
    const matchSearch =
      o.customerName.toLowerCase().includes(search.toLowerCase()) ||
      o._id.toLowerCase().includes(search.toLowerCase());
    const matchFilter = activeFilter === "All" || o.status === activeFilter;
    return matchSearch && matchFilter;
  });

  const handleStatusChange = async (id, newStatus) => {
    try {
      await fetch(
        `https://accessories-management-system-production.up.railway.app/api/orders/${id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status: newStatus }),
        },
      );
      setOrders(
        orders.map((o) => (o._id === id ? { ...o, status: newStatus } : o)),
      );
    } catch (error) {
      alert("Something went wrong!");
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this order? This action cannot be undone.",
    );

    if (confirmDelete) {
      try {
        const response = await fetch(
          `https://accessories-management-system-production.up.railway.app/api/orders/${id}`,
          {
            method: "DELETE",
          },
        );
        if (response.ok) {
          setOrders(orders.filter((o) => o._id !== id));
          alert("Order deleted successfully! ✅");
        } else {
          alert("Failed to delete order. Please try again.");
        }
      } catch (error) {
        alert("Something went wrong!");
      }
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

        {/* Table */}
        <div className="orders-card">
          <table className="orders-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Type</th>
                <th style={{ textAlign: "center" }}>Date</th>
                <th>Status</th>
                <th>Update Status</th>
                <th style={{ textAlign: "center" }}>Delete</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan="8">
                    <div className="empty-state">No orders found.</div>
                  </td>
                </tr>
              ) : (
                filtered.map((order, index) => {
                  const orderType = getOrderTypeBadge(order.orderType);
                  return (
                    <tr
                      key={order._id}
                      onClick={() => navigate(`/admin/orders/${order._id}`)}
                      style={{ cursor: "pointer" }}
                    >
                      <td style={{ color: "#aaa" }}>{index + 1}</td>
                      <td className="order-id">#{order._id.slice(-5)}</td>
                      <td>
                        <div className="order-customer">
                          {order.customerName}
                        </div>
                      </td>
                      <td>
                        <span
                          style={{
                            ...orderType.style,
                            fontSize: "11px",
                            fontWeight: "600",
                            padding: "4px 12px",
                            borderRadius: "20px",
                            display: "inline-block",
                          }}
                        >
                          {orderType.label}
                        </span>
                      </td>
                      <td
                        style={{
                          textAlign: "center",
                          color: "#aaa",
                          fontSize: "12px",
                        }}
                      >
                        {order.createdAt
                          ? new Date(order.createdAt).toLocaleDateString(
                              "en-US",
                              {
                                month: "short",
                                day: "numeric",
                                year: "numeric",
                              },
                            )
                          : "N/A"}
                      </td>
                      <td>
                        <span className={getBadgeClass(order.status)}>
                          {order.status}
                        </span>
                      </td>
                      <td onClick={(e) => e.stopPropagation()}>
                        <select
                          className={getSelectClass(order.status)}
                          value={order.status}
                          onChange={(e) =>
                            handleStatusChange(order._id, e.target.value)
                          }
                        >
                          <option value="Pending">Pending</option>
                          <option value="Confirmed">Confirmed</option>
                          <option value="Delivered">Delivered</option>
                        </select>
                      </td>
                      <td
                        style={{ textAlign: "center" }}
                        onClick={(e) => e.stopPropagation()}
                      >
                        <button
                          className="btn-delete"
                          onClick={() => handleDelete(order._id)}
                          style={{ margin: "0 auto" }}
                        >
                          <FiTrash2 />
                        </button>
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

export default Orders;
