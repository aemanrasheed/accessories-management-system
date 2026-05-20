import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute"; // Imported Guard
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import AddProduct from "./pages/AddProduct";
import EditProduct from "./pages/EditProduct";
import Categories from "./pages/Categories";
import Orders from "./pages/Orders";
import Customers from "./pages/Customers";
import Reviews from "./pages/Reviews";
import OrderDetail from "./pages/OrderDetail";
import "./styles/global.css";

const AdminRoutes = () => {
  return (
    <Routes>
      {/* Public Login Route */}
      <Route path="login" element={<Login />} />

      {/* All Private Guarded Routes */}
      <Route path="dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
      <Route path="products" element={<ProtectedRoute><Products /></ProtectedRoute>} />
      <Route path="products/add" element={<ProtectedRoute><AddProduct /></ProtectedRoute>} />
      <Route path="products/edit/:id" element={<ProtectedRoute><EditProduct /></ProtectedRoute>} />
      <Route path="categories" element={<ProtectedRoute><Categories /></ProtectedRoute>} />
      <Route path="orders" element={<ProtectedRoute><Orders /></ProtectedRoute>} />
      <Route path="customers" element={<ProtectedRoute><Customers /></ProtectedRoute>} />
      <Route path="orders/:id" element={<ProtectedRoute><OrderDetail /></ProtectedRoute>} />
      <Route path="reviews" element={<ProtectedRoute><Reviews /></ProtectedRoute>} />
    </Routes>
  );
};

export default AdminRoutes;