import React from 'react';
import { Users, Clock, Code, Star } from 'lucide-react';
import '../style/PairingStats.css';

const PairingStats = () => {
  const stats = [
    {
      icon: Users,
      label: 'Sessions',
      value: '127',
      subtext: 'total sessions',
      colorClass: 'blue',
    },
    {
      icon: Clock,
      label: 'Hours',
      value: '89',
      subtext: 'coding together',
      colorClass: 'green',
    },
    {
      icon: Code,
      label: 'Languages',
      value: '8',
      subtext: 'explored',
      colorClass: 'purple',
    },
    {
      icon: Star,
      label: 'Rating',
      value: '4.9',
      subtext: 'peer rating',
      colorClass: 'amber',
    }
  ];

  return (
    <div className="pairing-stats-grid">
      {stats.map((stat, index) => (
        <div key={index} className={`stat-card ${stat.colorClass}`}>
          <div className="stat-icon-container">
            <div className={`stat-icon-circle ${stat.colorClass}`}>
              <stat.icon className="stat-icon" />
            </div>
          </div>
          <div>
            <p className={`stat-value ${stat.colorClass}`}>{stat.value}</p>
            <p className="stat-subtext">{stat.subtext}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default PairingStats;