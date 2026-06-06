import { useState } from "react";
import api from "../services/api";
import Signup from "./Signup";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showSignup, setShowSignup] = useState(false);

  if (showSignup) {
    return <Signup onBack={() => setShowSignup(false)} />;
  }

  const login = async () => {
    if (!email || !password) {
      setError("Please enter email and password");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await api.post("/auth/login", {
        email,
        password,
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.user.role);
      localStorage.setItem("userName", res.data.user.name);

      window.location.reload();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Login Failed"
      );
    }

    setLoading(false);
  };

  return (
    <div
      className="auth-container"
      style={{
        background:
          "linear-gradient(135deg,#4f46e5,#06b6d4)",
      }}
    >
      <div
        className="auth-card"
        style={{
          backdropFilter: "blur(20px)",
          border: "1px solid rgba(255,255,255,0.2)",
        }}
      >
        <div className="text-center mb-4">
          <h1
            style={{
              fontWeight: "800",
              color: "#4f46e5",
            }}
          >
            ⭐ Store Rating
          </h1>

          <p
            style={{
              color: "#64748b",
            }}
          >
            Welcome Back
          </p>
        </div>

        {error && (
          <div className="alert alert-danger">
            {error}
          </div>
        )}

        <div className="mb-3">
          <label>Email</label>

          <input
            className="form-control"
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
          />
        </div>

        <div className="mb-3">
          <label>Password</label>

          <input
            className="form-control"
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
          />
        </div>

        <button
          className="btn btn-primary w-100"
          onClick={login}
          disabled={loading}
        >
          {loading
            ? "Signing In..."
            : "Login"}
        </button>

        <hr />

        <button
          className="btn btn-outline-primary w-100"
          onClick={() =>
            setShowSignup(true)
          }
        >
          Create New Account
        </button>
      </div>
    </div>
  );
}

export default Login;