import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const isAuthenticated =
    sessionStorage.getItem("isAdminAuthenticated") === "true";

  if (!isAuthenticated) {
    // Force redirect back to the login screen if trying to bypass via URL
    return <Navigate to="/admin/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
