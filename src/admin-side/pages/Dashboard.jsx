import Sidebar from "../components/Sidebar";
import StatCard from "../components/StatCard";
import "../styles/Dashboard.css";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { FiSearch } from "react-icons/fi";
import { FiShoppingBag, FiPackage, FiUsers, FiAlertTriangle } from "react-icons/fi";

const recentOrders = [
  { id: "#001", customer: "Sara K.", item: "Pearl Bow", status: "Delivered", amount: "Rs. 350" },
  { id: "#002", customer: "Hina M.", item: "Beaded Bracelet", status: "Confirmed", amount: "Rs. 500" },
  { id: "#003", customer: "Fatima R.", item: "Heart Locket", status: "Pending", amount: "Rs. 800" },
  { id: "#004", customer: "Ayesha T.", item: "Star Phone Charm", status: "Delivered", amount: "Rs. 300" },
  { id: "#005", customer: "Zara N.", item: "Pearl Bow", status: "Pending", amount: "Rs. 350" },
];

const lowStockItems = [
  { name: "Pearl Bow", category: "Bows", stock: 2 },
  { name: "Heart Locket", category: "Lockets", stock: 1 },
  { name: "Star Phone Charm", category: "Phone Charms", stock: 3 },
];

const categories = [
  { icon: "🎀", name: "Bows", count: 12 },
  { icon: "💫", name: "Bracelets", count: 8 },
  { icon: "🔮", name: "Lockets", count: 5 },
  { icon: "📱", name: "Phone Charms", count: 9 },
];

const getBadgeClass = (status) => {
  if (status === "Pending") return "badge badge-pending";
  if (status === "Confirmed") return "badge badge-confirmed";
  if (status === "Delivered") return "badge badge-delivered";
};

const Dashboard = () => {
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long", year: "numeric", month: "long", day: "numeric"
  });
  const salesData = [
    { month: "Jan", sales: 40 },
    { month: "Feb", sales: 65 },
    { month: "Mar", sales: 50 },
    { month: "Apr", sales: 80 },
    { month: "May", sales: 55 },
    { month: "Jun", sales: 90 },
    { month: "Jul", sales: 70 },
    { month: "Aug", sales: 110 },
    { month: "Sep", sales: 85 },
    { month: "Oct", sales: 95 },
    { month: "Nov", sales: 120 },
    { month: "Dec", sales: 100 },
  ];
  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="dashboard-main">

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
  <strong> Admin</strong>
</div>
  </div>
</div>

        {/* Stat Cards */}
        <div className="stat-cards-row">
          <StatCard icon="🛍️" label="Total Products" value="34" bgColor="#fdeef0" />
          <StatCard icon="📦" label="Total Orders" value="128" bgColor="#e8f4fd" />
          <StatCard icon="👥" label="Total Customers" value="56" bgColor="#eafaf1" />
          <StatCard icon="⚠️" label="Low Stock Alerts" value="3" bgColor="#fff4e0" />
        </div>

        {/* Categories */}
        <div className="categories-row">
          {categories.map((cat) => (
            <div className="category-card" key={cat.name}>
              <div className="cat-icon">{cat.icon}</div>
              <h4>{cat.name}</h4>
              <p>{cat.count} Products</p>
            </div>
          ))}
        </div>

        {/* Bottom Row */}
        <div className="dashboard-bottom-row">
            {/* Sales Chart */}
<div className="dashboard-card" style={{ marginBottom: "1.25rem" }}>
  <h2>📈 Monthly Sales Overview</h2>
  <ResponsiveContainer width="100%" height={220}>
    <BarChart data={salesData} barSize={28}>
      <CartesianGrid strokeDasharray="3 3" stroke="#f5eeee" />
      <XAxis
        dataKey="month"
        tick={{ fontSize: 12, fill: "#aaa" }}
        axisLine={false}
        tickLine={false}
      />
      <YAxis
        tick={{ fontSize: 12, fill: "#aaa" }}
        axisLine={false}
        tickLine={false}
      />
      <Tooltip
        contentStyle={{
          borderRadius: "10px",
          border: "none",
          boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
          fontSize: "13px"
        }}
        cursor={{ fill: "#fdf8f8" }}
      />
      <Bar dataKey="sales" fill="#ae6b6b" radius={[6, 6, 0, 0]} />
    </BarChart>
  </ResponsiveContainer>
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
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        {recentOrders.map((order) => (
          <tr key={order.id}>
            <td>{order.id}</td>
            <td>{order.customer}</td>
            <td>{order.item}</td>
            <td>{order.amount}</td>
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

  {/* Low Stock Alerts */}
  <div className="dashboard-card">
    <h2>⚠️ Low Stock Alerts</h2>
    <div className="low-stock-list">
      {lowStockItems.map((item) => (
        <div className="low-stock-item" key={item.name}>
          <div>
            <div className="item-name">{item.name}</div>
            <div className="item-category">{item.category}</div>
          </div>
          <div className="item-stock">{item.stock} left</div>
        </div>
      ))}
    </div>
  </div>

</div>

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
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order) => (
                  <tr key={order.id}>
                    <td>{order.id}</td>
                    <td>{order.customer}</td>
                    <td>{order.item}</td>
                    <td>{order.amount}</td>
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

          {/* Low Stock Alerts */}
          <div className="dashboard-card">
            <h2>⚠️ Low Stock Alerts</h2>
            <div className="low-stock-list">
              {lowStockItems.map((item) => (
                <div className="low-stock-item" key={item.name}>
                  <div>
                    <div className="item-name">{item.name}</div>
                    <div className="item-category">{item.category}</div>
                  </div>
                  <div className="item-stock">{item.stock} left</div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </main>
    </div>
  );
};

export default Dashboard;