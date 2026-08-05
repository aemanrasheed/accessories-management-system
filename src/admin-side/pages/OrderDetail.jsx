import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import { FiArrowLeft, FiUser, FiShoppingBag, FiFileText } from "react-icons/fi";
import "../styles/OrderDetail.css";

const getBadgeClass = (status) => {
  if (status === "Pending") return "badge-pending";
  if (status === "Confirmed") return "badge-confirmed";
  if (status === "Delivered") return "badge-delivered";
};

const formatDate = (dateStr) => {
  if (!dateStr) return "";
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
};

const OrderDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  useEffect(() => {
    fetch(
      `https://accessories-management-system-production.up.railway.app/api/orders/${id}`,
    )
      .then((res) => res.json())
      .then((data) => {
        setOrder(data);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  }, [id]);

  if (loading)
    return (
      <div className="orders-layout">
        <Sidebar />
        <main className="orderdetail-main">
          <p style={{ color: "#aaa" }}>Loading order details...</p>
        </main>
      </div>
    );

  if (!order)
    return (
      <div className="orders-layout">
        <Sidebar />
        <main className="orderdetail-main">
          <p style={{ color: "#e74c3c" }}>Order not found.</p>
        </main>
      </div>
    );

  const total =
    order.total ||
    order.items?.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="orders-layout">
      <Sidebar />
      <main className="orderdetail-main page-animate">
        <div className="orderdetail-topbar">
          <button
            className="btn-back"
            onClick={() => navigate("/admin/orders")}
          >
            <FiArrowLeft /> Back
          </button>
          <div>
            <h1>Order #{order._id.slice(-5)}</h1>
            <p>Placed on {formatDate(order.createdAt)}</p>
          </div>
        </div>

        <div className="orderdetail-grid">
          {/* Card 1 - Customer Info */}
          <div className="orderdetail-card">
            <div className="orderdetail-card-header">
              <div
                className="orderdetail-card-icon"
                style={{ background: "#fdeef0" }}
              >
                <FiUser style={{ color: "#ae6b6b" }} />
              </div>
              <h2>Customer Info</h2>
            </div>
            <div className="orderdetail-info-row">
              <span>Name</span>
              <strong>{order.customerName}</strong>
            </div>
            <div className="orderdetail-info-row">
              <span>Phone</span>
              <strong>{order.whatsapp || "—"}</strong>
            </div>
            <div className="orderdetail-info-row">
              <span>City</span>
              <strong>{order.city || "—"}</strong>
            </div>
            <div className="orderdetail-info-row">
              <span>Address</span>
              <strong>{order.address || "—"}</strong>
            </div>

            {/* ADDED: category, color, material for custom orders */}
            {order.orderType === "Custom" && (
              <>
                <div className="orderdetail-info-row">
                  <span>Category</span>
                  <strong>{order.category || "—"}</strong>
                </div>
                <div className="orderdetail-info-row">
                  <span>Color</span>
                  <strong>{order.color || "—"}</strong>
                </div>
                <div className="orderdetail-info-row">
                  <span>Material</span>
                  <strong>{order.material || "—"}</strong>
                </div>
              </>
            )}

            <div className="orderdetail-info-row">
              <span>Order Type</span>
              <span
                style={{
                  background:
                    order.orderType === "Custom" ? "#fdeef0" : "#f5f0ff",
                  color: order.orderType === "Custom" ? "#ae6b6b" : "#7c5cbf",
                  fontSize: "11px",
                  fontWeight: "600",
                  padding: "4px 12px",
                  borderRadius: "20px",
                }}
              >
                {order.orderType || "Standard"}
              </span>
            </div>
            <div className="orderdetail-info-row">
              <span>Status</span>
              <span className={getBadgeClass(order.status)}>
                {order.status}
              </span>
            </div>
            <div className="orderdetail-info-row">
              <span>Order Date</span>
              <strong>{formatDate(order.createdAt)}</strong>
            </div>
          </div>

          {/* Card 2 - Notes or Custom Details */}
          <div className="orderdetail-card">
            <div className="orderdetail-card-header">
              <div
                className="orderdetail-card-icon"
                style={{ background: "#f5f0ff" }}
              >
                <FiFileText style={{ color: "#7c5cbf" }} />
              </div>
              <h2>
                {order.orderType === "Custom"
                  ? "Customization Details"
                  : "Notes & Description"}
              </h2>
            </div>

            {/* CHANGED: order.notes → order.description */}
            <div className="orderdetail-notes-box">
              {order.description ? (
                <p>{order.description}</p>
              ) : (
                <p className="orderdetail-notes-empty">
                  No notes added for this order.
                </p>
              )}
            </div>

            {/* ADDED: reference photos for custom orders */}
            {order.orderType === "Custom" &&
              order.photos &&
              order.photos.length > 0 && (
                <div style={{ marginTop: "16px" }}>
                  <p
                    style={{
                      fontSize: "13px",
                      color: "#888",
                      marginBottom: "10px",
                    }}
                  >
                    Reference Photos
                  </p>
                  <div
                    style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}
                  >
                    {order.photos.map((photo, i) => (
                      <img
                        key={i}
                        src={photo}
                        alt={`ref-${i}`}
                        onClick={() => setSelectedPhoto(photo)}
                        style={{
                          width: "80px",
                          height: "80px",
                          objectFit: "cover",
                          borderRadius: "8px",
                          cursor: "pointer",
                          border: "1px solid #e0d0d0",
                          transition: "transform 0.2s",
                        }}
                        onMouseEnter={(e) =>
                          (e.target.style.transform = "scale(1.05)")
                        }
                        onMouseLeave={(e) =>
                          (e.target.style.transform = "scale(1)")
                        }
                      />
                    ))}
                  </div>
                </div>
              )}
          </div>

          {/* Card 3 - Order Summary */}
          <div className="orderdetail-card">
            <div className="orderdetail-card-header">
              <div
                className="orderdetail-card-icon"
                style={{ background: "#e8f4fd" }}
              >
                <FiShoppingBag style={{ color: "#3498db" }} />
              </div>
              <h2>Order Summary</h2>
            </div>
            {order.orderType === "Custom" ? (
              <p className="orderdetail-notes-empty">
                This is a custom order. No standard items.
              </p>
            ) : (
              <>
                <table className="orderdetail-table">
                  <thead>
                    <tr>
                      <th>Item</th>
                      <th style={{ textAlign: "center" }}>Qty</th>
                      <th style={{ textAlign: "right" }}>Price</th>
                      <th style={{ textAlign: "right" }}>Subtotal</th>
                    </tr>
                  </thead>
                  <tbody>
                    {order.items?.map((item, index) => (
                      <tr key={index}>
                        <td>{item.name}</td>
                        <td style={{ textAlign: "center" }}>{item.quantity}</td>
                        <td style={{ textAlign: "right" }}>Rs. {item.price}</td>
                        <td style={{ textAlign: "right" }}>
                          Rs. {item.price * item.quantity}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div className="orderdetail-total">
                  <span>Total Amount</span>
                  <strong>Rs. {total}</strong>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Lightbox */}
        {selectedPhoto && (
          <div
            onClick={() => setSelectedPhoto(null)}
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              width: "100vw",
              height: "100vh",
              background: "rgba(0,0,0,0.85)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 99999,
              cursor: "pointer",
            }}
          >
            <img
              src={selectedPhoto}
              alt="full"
              style={{
                maxWidth: "90%",
                maxHeight: "90%",
                borderRadius: "12px",
                boxShadow: "0 10px 40px rgba(0,0,0,0.5)",
                marginRight: "20%",
              }}
            />
            <span
              style={{
                position: "absolute",
                top: "20px",
                right: "30px",
                color: "white",
                fontSize: "30px",
                cursor: "pointer",
              }}
            >
              ✕
            </span>
          </div>
        )}
      </main>
    </div>
  );
};

export default OrderDetail;
