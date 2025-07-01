import React from 'react';
import { useAuth } from '../context/AuthContext';
import '../style/WelcomeHeader.css';

const WelcomeHeader = () => {
  const { user } = useAuth();

  const currentTime = new Date().getHours();
  const getGreeting = () => {
    if (currentTime < 12) return 'Good morning';
    if (currentTime < 18) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="welcome-header">
      <h1 className="welcome-title">
        {getGreeting()}, {(user?.name || 'Coder').charAt(0).toUpperCase() + (user?.name || 'Coder').slice(1).toLowerCase()}! 👋
      </h1>
      <p className="welcome-subtext">
        Ready to code with someone awesome today? Let’s make some magic happen.
      </p>
    </div>
  );
};

export default WelcomeHeader;