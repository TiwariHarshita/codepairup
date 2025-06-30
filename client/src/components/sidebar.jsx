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

const cn = (...classes) => classes.filter(Boolean).join(" ");

const Sidebar = ({ className }) => {
  const menuItems = [
    { icon: Home, label: "Dashboard", active: true },
    { icon: Code, label: "Pair Now" },
    { icon: Users, label: "Community" },
    { icon: MessageCircle, label: "Messages" },
    { icon: Calendar, label: "Schedule" },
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
          >
            <item.icon className="icon" />
            <span className="label">{item.label}</span>
          </button>
        ))}
      </nav>

      {/* User Profile */}
      <div className="sidebar-user">
        <div className="user-info">
          <div className="user-avatar">JD</div>
          <div>
            <p className="user-name">John Doe</p>
            <p className="user-role">Level 5 Coder</p>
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