import React from 'react';
import { useAuth } from '../context/AuthContext';
import '../style/WelcomeHeader.css';

const WelcomeHeader = () => {
  const { user } = useAuth();

  const currentTime = new Date().getHours();
  const getGreeting = () => {
  const currentTime = new Date().getHours();

  if (currentTime >= 22 || currentTime < 5) {
    return "Welcome back night owl";
  } else if (currentTime >= 5 && currentTime < 9) {
    return "Rise and shine";
  } else if (currentTime >= 9 && currentTime < 12) {
    return "Good morning ☕💻";
  } else if (currentTime >= 12 && currentTime < 14) {
    return "Lunch break coding?";
  } else if (currentTime >= 14 && currentTime < 18) {
    return "Good afternoon";
  } else if (currentTime >= 18 && currentTime < 22) {
    return "Good evening 🌇";
  } else {
    return "Hey there"; // fallback just in case
  }
};

  return (
    <div className="welcome-header">
      <h1 className="welcome-title">
        {getGreeting()} , {(user?.name || 'Coder').charAt(0).toUpperCase() + (user?.name || 'Coder').slice(1).toLowerCase()} !
      </h1>
      <p className="welcome-subtext">
        Ready to code with someone awesome today? Let’s make some magic happen.
      </p>
    </div>
  );
};

export default WelcomeHeader;