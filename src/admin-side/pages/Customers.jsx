import { useState } from "react";
import Sidebar from "../components/Sidebar";
import { FiSearch, FiUsers } from "react-icons/fi";
import "../styles/Customers.css";

const initialCustomers = [
  { id: 1, name: "Sara K.", phone: "0300-1234567", orders: 5 },
  { id: 2, name: "Hina M.", phone: "0301-2345678", orders: 3 },
  { id: 3, name: "Fatima R.", phone: "0302-3456789", orders: 7 },
  { id: 4, name: "Ayesha T.", phone: "0303-4567890", orders: 2 },
  { id: 5, name: "Zara N.", phone: "0304-5678901", orders: 4 },
  { id: 6, name: "Maryam A.", phone: "0305-6789012", orders: 1 },
  { id: 7, name: "Noor F.", phone: "0306-7890123", orders: 6 },
];

const Customers = () => {
  const [customers, setCustomers] = useState(initialCustomers);
  const [search, setSearch] = useState("");

  const filtered = customers.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.phone.includes(search)
  );

  const getInitials = (name) => {
    return name.split(" ").map((n) => n[0]).join("").toUpperCase();
  };

  return (
    <div className="customers-layout">
      <Sidebar />

      <main className="customers-main page-animate">

        {/* Top Bar */}
        <div className="customers-topbar">
          <h1>Customers</h1>
        </div>

        {/* Single Stat Card */}
        <div className="customers-stat-row">
          <div className="customers-stat-card">
            <div className="customers-stat-icon" style={{ background: "#fdeef0" }}>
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
                  <tr key={customer.id}>
                    <td>{index + 1}</td>
                    <td>
                      <div className="customer-info">
                        <div className="customer-avatar">
                          {getInitials(customer.name)}
                        </div>
                        <div className="customer-name">{customer.name}</div>
                      </div>
                    </td>
                    <td className="customer-phone">{customer.phone}</td>
                    <td>{customer.orders} Orders</td>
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