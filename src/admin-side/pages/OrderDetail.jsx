import { useParams, useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import { FiArrowLeft } from "react-icons/fi";
import "../styles/OrderDetail.css";

const allOrders = [
  {
    id: "001",
    customer: "Sara K.",
    phone: "0300-1234567",
    date: "May 1, 2026",
    status: "Delivered",
    items: [
      { name: "Pearl Bow", qty: 1, price: 350 },
      { name: "Velvet Bow", qty: 2, price: 400 },
    ],
  },
  {
    id: "002",
    customer: "Hina M.",
    phone: "0301-2345678",
    date: "May 3, 2026",
    status: "Confirmed",
    items: [
      { name: "Beaded Bracelet", qty: 1, price: 500 },
    ],
  },
  {
    id: "003",
    customer: "Fatima R.",
    phone: "0302-3456789",
    date: "May 5, 2026",
    status: "Pending",
    items: [
      { name: "Heart Locket", qty: 1, price: 800 },
      { name: "Pearl Bow", qty: 1, price: 350 },
    ],
  },
  {
    id: "004",
    customer: "Ayesha T.",
    phone: "0303-4567890",
    date: "May 7, 2026",
    status: "Delivered",
    items: [
      { name: "Star Phone Charm", qty: 1, price: 300 },
    ],
  },
  {
    id: "005",
    customer: "Zara N.",
    phone: "0304-5678901",
    date: "May 9, 2026",
    status: "Pending",
    items: [
      { name: "Pearl Bow", qty: 1, price: 350 },
    ],
  },
  {
    id: "006",
    customer: "Maryam A.",
    phone: "0305-6789012",
    date: "May 10, 2026",
    status: "Confirmed",
    items: [
      { name: "Velvet Bow", qty: 1, price: 400 },
    ],
  },
  {
    id: "007",
    customer: "Noor F.",
    phone: "0306-7890123",
    date: "May 11, 2026",
    status: "Pending",
    items: [
      { name: "Gold Bracelet", qty: 1, price: 700 },
    ],
  },
];

const getBadgeClass = (status) => {
  if (status === "Pending") return "badge-pending";
  if (status === "Confirmed") return "badge-confirmed";
  if (status === "Delivered") return "badge-delivered";
};

const OrderDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const order = allOrders.find((o) => o.id === id);

  if (!order) {
    return (
      <div className="orders-layout">
        <Sidebar />
        <main className="orderdetail-main">
          <p>Order not found.</p>
        </main>
      </div>
    );
  }

  const total = order.items.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className="orders-layout">
      <Sidebar />

      <main className="orderdetail-main page-animate">

        {/* Top Bar */}
        <div className="orderdetail-topbar">
          <button className="btn-back" onClick={() => navigate("/admin/orders")}>
            <FiArrowLeft /> Back
          </button>
          <div>
            <h1>Order #{order.id}</h1>
            <p>Placed on {order.date}</p>
          </div>
        </div>

        <div className="orderdetail-grid">

          {/* Customer Info */}
          <div className="orderdetail-card">
            <h2>Customer Info</h2>
            <div className="orderdetail-info-row">
              <span>Name</span>
              <strong>{order.customer}</strong>
            </div>
            <div className="orderdetail-info-row">
              <span>Phone</span>
              <strong>{order.phone}</strong>
            </div>
            <div className="orderdetail-info-row">
              <span>Order Date</span>
              <strong>{order.date}</strong>
            </div>
            <div className="orderdetail-info-row">
              <span>Status</span>
              <span className={getBadgeClass(order.status)}>{order.status}</span>
            </div>
          </div>

          {/* Order Summary */}
          <div className="orderdetail-card">
            <h2>Order Summary</h2>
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
                {order.items.map((item, index) => (
                  <tr key={index}>
                    <td>{item.name}</td>
                    <td style={{ textAlign: "center" }}>{item.qty}</td>
                    <td style={{ textAlign: "right" }}>Rs. {item.price}</td>
                    <td style={{ textAlign: "right" }}>Rs. {item.price * item.qty}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="orderdetail-total">
              <span>Total</span>
              <strong>Rs. {total}</strong>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
};

export default OrderDetail;