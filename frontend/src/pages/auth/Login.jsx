import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useAuth from "../../context/useAuth.js";
import { getError } from "../../services/api.js";

import "./Auth.css";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

const handleSubmit = async (e) => {
  e.preventDefault();

  setError("");
  setLoading(true);

  try {
    const user = await login(formData);

    const role = String(user.role || "").toLowerCase();

    if (role === "admin") {
      navigate("/admin/dashboard", { replace: true });
    } else if (role === "student") {
      navigate("/student/dashboard", { replace: true });
    } else {
      setError("Your account role is not recognized.");
    }
  } catch (err) {
    setError(getError(err));
  } finally {
    setLoading(false);
  }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">MUD</div>

        <h1>Welcome Back</h1>

        <p className="auth-subtitle">
          Maa Umiya Dham Girls Hostel
        </p>

        {error && <div className="auth-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email Address</label>

            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>

            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <button
            type="submit"
            className="auth-button"
            disabled={loading}
          >
            {loading ? "Please wait..." : "Login"}
          </button>
        </form>

        <p className="auth-footer">
          Don't have an account?{" "}
          <Link to="/register">Apply for Admission</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;