import { useState } from "react";
import Sidebar from "../components/Sidebar";
import { FiSearch, FiTrash2, FiUsers } from "react-icons/fi";
import { MdBlock, MdCheckCircle } from "react-icons/md";
import "../styles/Customers.css";

const initialCustomers = [
  { id: 1, name: "Sara K.", email: "sara@gmail.com", orders: 5, status: "Active" },
  { id: 2, name: "Hina M.", email: "hina@gmail.com", orders: 3, status: "Active" },
  { id: 3, name: "Fatima R.", email: "fatima@gmail.com", orders: 7, status: "Active" },
  { id: 4, name: "Ayesha T.", email: "ayesha@gmail.com", orders: 2, status: "Blocked" },
  { id: 5, name: "Zara N.", email: "zara@gmail.com", orders: 4, status: "Active" },
  { id: 6, name: "Maryam A.", email: "maryam@gmail.com", orders: 1, status: "Active" },
  { id: 7, name: "Noor F.", email: "noor@gmail.com", orders: 6, status: "Blocked" },
];

const Customers = () => {
  const [customers, setCustomers] = useState(initialCustomers);
  const [search, setSearch] = useState("");

  const filtered = customers.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.email.toLowerCase().includes(search.toLowerCase())
  );

  const totalCustomers = customers.length;
  const activeCount = customers.filter(c => c.status === "Active").length;
  const blockedCount = customers.filter(c => c.status === "Blocked").length;

  const handleToggleBlock = (id) => {
    setCustomers(customers.map(c => {
      if (c.id === id) {
        return { ...c, status: c.status === "Active" ? "Blocked" : "Active" };
      }
      return c;
    }));
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this customer?")) {
      setCustomers(customers.filter(c => c.id !== id));
    }
  };

  const getInitials = (name) => {
    return name.split(" ").map(n => n[0]).join("").toUpperCase();
  };

  return (
    <div className="customers-layout">
      <Sidebar />

      <main className="customers-main page-animate">

        {/* Top Bar */}
        <div className="customers-topbar">
          <h1>Customers</h1>
        </div>

        {/* Stat Cards */}
        <div className="customers-stat-row">
          <div className="customers-stat-card">
            <div className="customers-stat-icon" style={{ background: "#fdeef0" }}>
              <FiUsers style={{ color: "#ae6b6b" }} />
            </div>
            <div>
              <h3>{totalCustomers}</h3>
              <p>Total Customers</p>
            </div>
          </div>

          <div className="customers-stat-card">
            <div className="customers-stat-icon" style={{ background: "#eafaf1" }}>
              <MdCheckCircle style={{ color: "#27ae60" }} />
            </div>
            <div>
              <h3>{activeCount}</h3>
              <p>Active</p>
            </div>
          </div>

          <div className="customers-stat-card">
            <div className="customers-stat-icon" style={{ background: "#fdeef0" }}>
              <MdBlock style={{ color: "#e74c3c" }} />
            </div>
            <div>
              <h3>{blockedCount}</h3>
              <p>Blocked</p>
            </div>
          </div>
        </div>

        {/* Actions Row */}
        <div className="customers-actions">
          <div className="customers-search">
            <FiSearch style={{ color: "#aaa" }} />
            <input
              type="text"
              placeholder="Search customers..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* Table */}
        <div className="customers-card">
          <table className="customers-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Customer</th>
                <th>Orders</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan="5">
                    <div className="empty-state">No customers found.</div>
                  </td>
                </tr>
              ) : (
                filtered.map((customer, index) => (
                  <tr key={customer.id}>
                    <td>{index + 1}</td>
                    <td>
                      <div className="customer-info">
                        <div className="customer-avatar">
                          {getInitials(customer.name)}
                        </div>
                        <div>
                          <div className="customer-name">{customer.name}</div>
                          <div className="customer-email">{customer.email}</div>
                        </div>
                      </div>
                    </td>
                    <td>{customer.orders} Orders</td>
                    <td>
                      <span className={customer.status === "Active" ? "badge-active" : "badge-blocked"}>
                        {customer.status}
                      </span>
                    </td>
                    <td>
                      <div className="action-btns">
                        <button
                          className={customer.status === "Active" ? "btn-block" : "btn-unblock"}
                          onClick={() => handleToggleBlock(customer.id)}
                        >
                          {customer.status === "Active" ? "Block" : "Unblock"}
                        </button>
                        <button
                          className="btn-delete"
                          onClick={() => handleDelete(customer.id)}
                        >
                          <FiTrash2 /> Delete
                        </button>
                      </div>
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

export default Customers;