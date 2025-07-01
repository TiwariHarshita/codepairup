import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";
import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "../firebase";
import API from "../services/api";
import "../style/Login.css";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleEmailLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/auth/login", form);
      login(res.data, res.data.token);
      toast.success("Logged in successfully!");
      navigate(res.data.user.isProfileComplete ? "/dashboard" : "/onboarding");
    } catch (err) {
      console.error(err);
      toast.error("Invalid credentials");
    }
  };

  const handleGoogleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const { email, displayName } = result.user;

      const res = await API.post("/auth/google-login", {
        email,
        name: displayName,
      });

      login(res.data, res.data.token);
      toast.success("Logged in with Google!");
      navigate(res.data.user.isProfileComplete ? "/dashboard" : "/onboarding");
    } catch (err) {
      console.error("Google login failed:", err);
      toast.error("Google login failed");
    }
  };

  return (
    <div className="login-container">
      <form onSubmit={handleEmailLogin} className="login-form">
        <h2 className="login-title">Login</h2>
        <input
          name="email"
          type="email"
          placeholder="Email"
          onChange={handleChange}
          className="login-input"
          required
        />
        <input
          name="password"
          type="password"
          placeholder="Password"
          onChange={handleChange}
          className="login-input"
          required
        />
        <button type="submit" className="login-button">
          Login with Email
        </button>
        <div className="divider">OR</div>
        <button
          type="button"
          className="google-button"
          onClick={handleGoogleLogin}
        >
          Continue with Google
        </button>
      </form>
    </div>
  );
};

export default Login;