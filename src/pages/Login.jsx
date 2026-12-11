
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { X } from "lucide-react";
import API from "../services/api";
import banner from "../assets/loginimg.png";
import "./Auth.css";
import lavielogo from "../assets/lavielogo.png";
function Login({ onClose }) {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const [forgotMode, setForgotMode] = useState(false);

  const isPopup = typeof onClose === "function";

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // ================= LOGIN =================

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const response = await API.post(
        "/users/login",
        formData
      );

      localStorage.setItem(
        "customerToken",
        response.data.token
      );

      localStorage.setItem(
        "customerUser",
        JSON.stringify(response.data.user)
      );

      window.dispatchEvent(
        new Event("customerAuthChanged")
      );

      if (isPopup) {
        onClose();
      } else {
        navigate("/");
      }

    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Login failed. Please check your details."
      );
    } finally {
      setLoading(false);
    }
  };

  // ================= FORGOT PASSWORD =================

  const handleForgotPassword = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const response = await API.post(
        "/users/forgot-password",
        {
          email: formData.email
        }
      );

      setSuccess(response.data.message);

    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Unable to process your request. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // ================= RETURN TO LOGIN =================

  const showLogin = () => {
    setForgotMode(false);
    setError("");
    setSuccess("");
  };

  return (
    <div className={isPopup ? "login-popup-content" : "auth-container"}>

      {isPopup && (
        <button
          type="button"
          className="login-popup-close"
          onClick={onClose}
          aria-label="Close login"
        >
          <X size={22} />
        </button>
      )}

      {/* LEFT IMAGE */}
      <div className="login-banner">
        <img
          src={banner}
          alt="Lavie collection"
        />
      </div>

      {/* RIGHT LOGIN FORM */}
      <div className="auth-card">

        <Link
  to="/"
  className="auth-logo"
  onClick={isPopup ? onClose : undefined}
>
  <img src={lavielogo} alt="Lavie Logo" />
</Link>

        {forgotMode ? (
          <>
            <h2>Forgot Password?</h2>

            <p className="auth-subtitle">
              Enter your registered email address.
              We'll send you a password reset link.
            </p>

            <form onSubmit={handleForgotPassword}>

              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                required
              />

              {error && (
                <p className="auth-error">{error}</p>
              )}

              {success && (
                <p className="auth-success">{success}</p>
              )}

              <button type="submit" disabled={loading}>
                {loading ? "SENDING..." : "SEND RESET LINK"}
              </button>

            </form>

            <p className="auth-switch">
              Remember your password?{" "}
              <span
                onClick={showLogin}
                style={{
                  cursor: "pointer",
                  color: "#b77b46"
                }}
              >
                Back to Login
              </span>
            </p>
          </>
        ) : (
          <>
            <h2>Welcome Back</h2>

            <p className="auth-subtitle">
              Login to your Lavie account.
            </p>

            <form onSubmit={handleSubmit}>

              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                required
              />

              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                required
              />

              <div
                style={{
                  textAlign: "right",
                  marginBottom: "15px"
                }}
              >
                <span
                  onClick={() => {
                    setForgotMode(true);
                    setError("");
                    setSuccess("");
                  }}
                  style={{
                    cursor: "pointer",
                    color: "#b77b46",
                    fontSize: "13px"
                  }}
                >
                  Forgot Password?
                </span>
              </div>

              {error && (
                <p className="auth-error">{error}</p>
              )}

              <button type="submit" disabled={loading}>
                {loading ? "Logging in..." : "LOGIN"}
              </button>

            </form>

            <p className="auth-switch">
              Don't have an account?{" "}
              <Link
                to="/register"
                onClick={isPopup ? onClose : undefined}
              >
                Create Account
              </Link>
            </p>
          </>
        )}

      </div>
    </div>
  );
}

export default Login;
