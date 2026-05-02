import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";

const AdminRoutes = () => {
  return (
    <Routes>
      <Route path="login" element={<Login />} />
    </Routes>
  );
};

export default AdminRoutes;