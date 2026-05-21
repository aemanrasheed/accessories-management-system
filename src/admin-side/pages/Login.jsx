import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Login.css";

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const bgImage = "/images/login-bg.jpg";

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
  
    const savedPassword = localStorage.getItem("adminPassword") || "admin123";
    const savedEmail = "admin@gmail.com";
  
    setTimeout(() => {
      if (formData.email === savedEmail && formData.password === savedPassword) {
        localStorage.setItem("isAdminAuthenticated", "true");
        navigate("/admin/dashboard");
      } else {
        setError("Invalid email or password.");
        setLoading(false);
      }
    }, 1000);
  };
  
  return (
    <div className="login-container" style={{ backgroundImage: `url(${bgImage})` }}>
      <div className="login-card">

        {/* Left Panel */}
        <div className="login-left">
          <div className="login-circle-1" />
          <div className="login-circle-2" />
          <div className="login-circle-3" />

          <div className="login-left-content">
            <h2>Bows by Mary</h2>
            <p style={{ fontSize: "16px" }}>
              HandCrafted With Love
            </p>
            <div className="login-divider" />
          </div>

        </div>

        {/* Right Panel */}
        <div className="login-right">
          <div className="login-avatar">
            <span>🎀</span>
          </div>

          <h3>LOGIN</h3>

          <form className="login-form" onSubmit={handleSubmit}>

            <div className="login-input-group">
              <span>✉</span>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email"
                required
              />
            </div>

            <div className="login-input-group">
            <span style={{ color: "#ae6b6b", marginRight: "10px", fontSize: "16px" }}>🔒︎</span>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Password"
                required
              />
            </div>

            {error && <p className="login-error">{error}</p>}

            <div className="login-forgot">
              <span>Forgot Password?</span>
            </div>

            <div className="login-btn-wrapper">
              <button type="submit" className="login-btn" disabled={loading}>
                {loading ? "..." : "LOGIN"}
              </button>
            </div>

          </form>
        </div>

      </div>
    </div>
  );
};

export default Login;