import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";
import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "../firebase";
import API from "../services/api";
import "../style/Login.css";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleGoogleLogin = () => {
    signInWithPopup(auth, googleProvider)
      .then(async (result) => {
        const { email, displayName } = result.user;

        const res = await API.post("/auth/google-login", {
          email,
          name: displayName,
        });

        login(res.data, res.data.token);
        toast.success("Logged in with Google!");
        navigate(res.data.user.isProfileComplete ? "/dashboard" : "/onboarding");
      })
      .catch((err) => {
        console.error("Google login failed:", err);
        toast.error("Google login failed");
      });
  };

  const handleGoogleSignup = () => {
    signInWithPopup(auth, googleProvider)
      .then(async (result) => {
        const { email, displayName } = result.user;

        const res = await API.post("/auth/google-signup", {
          email,
          name: displayName,
        });

        login(res.data, res.data.token);
        toast.success("Signed up with Google!");
        navigate(res.data.user.isProfileComplete ? "/dashboard" : "/onboarding");
      })
      .catch((err) => {
        console.error("Google signup failed:", err);
        toast.error("Google signup failed");
      });
  };

  return (
    <div className="login-container">
      <button className="overlay-button login-btn" onClick={handleGoogleLogin}>
        LOGIN WITH GOOGLE
      </button>
      <button className="overlay-button signup-btn" onClick={handleGoogleSignup}>
        SIGNUP WITH GOOGLE
      </button>
    </div>
  );
};

export default Login;


