
import { useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import API from "../services/api";
import "./ResetPassword.css";

function ResetPassword() {
  const { token } = useParams();
  const navigate = useNavigate();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      const response = await API.post(
  `/users/reset-password/${token}`,
  { password }
);

      setMessage(response.data.message);

      setTimeout(() => {
        navigate("/login");
      }, 2000);

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to reset password. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="reset-password-page">
      <div className="reset-password-container">

        <h1>LAVIE</h1>

        <p className="reset-subtitle">CREATE A NEW PASSWORD</p>

        <h2>Reset Your Password</h2>

        <p className="reset-description">
          Enter your new password below to secure your account.
        </p>

        <form onSubmit={handleSubmit}>

          <label>New Password</label>
          <input
            type="password"
            placeholder="Enter new password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <label>Confirm Password</label>
          <input
            type="password"
            placeholder="Confirm new password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />

          {error && <p className="reset-error">{error}</p>}

          {message && <p className="reset-success">{message}</p>}

          <button type="submit" disabled={loading}>
            {loading ? "RESETTING..." : "RESET PASSWORD"}
          </button>

        </form>

        <Link to="/login" className="back-to-login">
          Back to Login
        </Link>

      </div>
    </div>
  );
}

export default ResetPassword;
