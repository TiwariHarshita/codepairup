import React from "react";
import {
  Home,
  Users,
  Calendar,
  Settings,
  LogOut,
  Code,
  MessageCircle,
} from "lucide-react";
import "../style/Sidebar.css";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
const cn = (...classes) => classes.filter(Boolean).join(" ");

const Sidebar = ({ className }) => {
  const { user } = useAuth(); 
  const navigate = useNavigate();
  const getInitial = (name) => {
    return name && typeof name === "string" ? name.charAt(0).toUpperCase() : "U";
  };

  const menuItems = [
    { icon: Home, label: "Dashboard", active: true },
    { icon: Code, label: "Pair Now" },
    { icon: Users, label: "Community" },
    { icon: MessageCircle, label: "TogetherCode" },
    { icon: Calendar, label: "TypingSpree" },
    { icon: Settings, label: "Settings" },
  ];

  return (
    <div className={cn("sidebar-container", className)}>
      {/* Logo */}
      <div className="sidebar-logo">
        <div className="logo-icon">
          <Code className="icon-white" />
        </div>
        <span className="logo-text">CodePair</span>
      </div>

      {/* Navigation */}
      <nav className="sidebar-nav">
        {menuItems.map((item, index) => (
          <button
            key={index}
            className={cn(
              "sidebar-button",
              item.active ? "sidebar-button-active" : "sidebar-button-inactive"
            )}
            onClick={() => {
              if (item.label === "Pair Now") navigate("/pair");
              else if (item.label === "Dashboard") navigate("/dashboard");
              else if (item.label === "TypingSpree") navigate("/typingspree");
              else if (item.label === "TogetherCode") navigate("/together");
              // you can handle other routes here later like "/messages", "/community" etc.
            }}
          >
            <item.icon className="icon" />
            <span className="label">{item.label}</span>
          </button>
        ))}
      </nav>

      {/* User Profile */}
      <div className="sidebar-user">
        <div className="user-info">
          <div className="user-avatar">
            {user?.avatar ? (
              <img  onClick={() => navigate("/profile")}
  src={
    user.avatar.startsWith("http")
      ? user.avatar
      : `${import.meta.env.VITE_API_URL || "http://localhost:5173"}${user.avatar}`
  }
  alt="User Avatar"
  className="avatar-image"
/>
            ) : (
              getInitial(user?.name)
            )}
          </div>
          <div>
            <p className="user-name">{(user?.name || "Coder").toUpperCase()}</p>
            <p className="user-role">{(user?.skillLevel || "Learner").toUpperCase()}</p>
          </div>
        </div>
        <button className="signout-btn">
          <LogOut className="icon-small" />
          <span>Sign out</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;