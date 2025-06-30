import React from 'react';
import { Video, MessageSquare, Coffee } from 'lucide-react';
import '../style/ActivePairings.css';

const ActivePairings = () => {
  const activePairings = [
    {
      id: 1,
      partner: 'Sarah Chen',
      project: 'React Component Library',
      time: '2h 15m',
      status: 'active',
      avatar: 'SC'
    },
    {
      id: 2,
      partner: 'Mike Rodriguez',
      project: 'API Design Workshop',
      time: '45m',
      status: 'break',
      avatar: 'MR'
    },
    {
      id: 3,
      partner: 'Emma Wilson',
      project: 'TypeScript Deep Dive',
      time: '1h 30m',
      status: 'active',
      avatar: 'EW'
    }
  ];

  return (
    <div className="active-pairings-container">
      <div className="header">
        <div className="icon-circle">
          <Video className="icon" />
        </div>
        <div>
          <h3 className="title">Active Pairings</h3>
          <p className="subtitle">Your current coding sessions</p>
        </div>
      </div>

      <div className="pairings-list">
        {activePairings.map((pairing) => (
          <div key={pairing.id} className="pairing-card">
            <div className="pairing-info">
              <div className="avatar-circle">
                <span className="avatar-text">{pairing.avatar}</span>
              </div>
              <div>
                <p className="partner-name">{pairing.partner}</p>
                <p className="project-name">{pairing.project}</p>
                <p className="time-elapsed">{pairing.time} elapsed</p>
              </div>
            </div>
            <div className="pairing-status">
              {pairing.status === 'active' ? (
                <div className="status-live">
                  <div className="live-dot" />
                  <span className="status-text">Live</span>
                </div>
              ) : (
                <div className="status-break">
                  <Coffee className="break-icon" />
                  <span className="break-text">Break</span>
                </div>
              )}
              <button className="message-btn">
                <MessageSquare className="msg-icon" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <button className="start-btn">
        Start New Pairing Session
      </button>
    </div>
  );
};

export default ActivePairings;