import React from 'react';
import Sidebar from '../components/sidebar';
import WelcomeHeader from '../components/WelcomeHeader';
import ThoughtBox from '../components/Thoughtbox';
import StreakBox from '../components/Streakbox';
import PairingStats from '../components/pairingStats';
import ActivePairings from '../components/activepairing';

import '../style/Dashboard.css'; 

const Dashboard = () => {
  return (
    <div className="dashboard-container">
      <Sidebar />

      <main className="dashboard-main">
        <WelcomeHeader />

        <div className="dashboard-section">
          <PairingStats />
        </div>

        <div className="dashboard-grid">
          <div className="dashboard-left">
            <ThoughtBox />
            <ActivePairings />
          </div>
          <div className="dashboard-right">
            <StreakBox />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;