import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import { FiSearch, FiUsers } from "react-icons/fi";
import "../styles/Customers.css";

const Customers = () => {
  const [customers, setCustomers] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch(
      "https://accessories-management-system-production.up.railway.app/api/orders",
    )
      .then((res) => res.json())
      .then((data) => {
        // Group orders by whatsapp number to get unique customers
        const customerMap = {};
        data.forEach((order) => {
          const phone = order.whatsapp || order.phone || "—";
          if (!customerMap[phone]) {
            customerMap[phone] = {
              name: order.customerName,
              phone: phone,
              orders: 1,
            };
          } else {
            customerMap[phone].orders += 1;
          }
        });
        setCustomers(Object.values(customerMap));
      })
      .catch((err) => console.log(err));
  }, []);

  const filtered = customers.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.phone.includes(search),
  );

  // Only first initial
  const getInitial = (name) => {
    if (!name) return "?";
    return name[0].toUpperCase();
  };

  return (
    <div className="customers-layout">
      <Sidebar />

      <main className="customers-main page-animate">
        {/* Top Bar */}
        <div className="customers-topbar">
          <h1>Customers</h1>
        </div>

        {/* Stat Card */}
        <div className="customers-stat-row">
          <div className="customers-stat-card">
            <div
              className="customers-stat-icon"
              style={{ background: "#fdeef0" }}
            >
              <FiUsers style={{ color: "#ae6b6b" }} />
            </div>
            <div>
              <h3>{customers.length}</h3>
              <p>Total Customers</p>
            </div>
          </div>
        </div>

        {/* Search */}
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
                <th>Phone</th>
                <th>Orders</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan="4">
                    <div className="empty-state">No customers found.</div>
                  </td>
                </tr>
              ) : (
                filtered.map((customer, index) => (
                  <tr key={customer.phone}>
                    <td>{index + 1}</td>
                    <td>
                      <div className="customer-info">
                        <div className="customer-avatar">
                          {getInitial(customer.name)}
                        </div>
                        <div className="customer-name">{customer.name}</div>
                      </div>
                    </td>
                    <td className="customer-phone">{customer.phone}</td>
                    <td>
                      {customer.orders}{" "}
                      {customer.orders === 1 ? "Order" : "Orders"}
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
