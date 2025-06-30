import React from 'react';
import { Flame, Target, Calendar } from 'lucide-react';
import '../style/StreakBox.css';

const StreakBox = () => {
  const currentStreak = 15;
  const longestStreak = 42;
  const todayPaired = true;

  const getStreakDays = () => {
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const isPaired = i === 0 ? todayPaired : Math.random() > 0.3;
      days.push({
        day: date.toLocaleDateString('en', { weekday: 'short' }),
        date: date.getDate(),
        paired: isPaired,
      });
    }
    return days;
  };

  return (
    <div className="streakbox-container">
      <div className="streakbox-header">
        <div className="streakbox-header-left">
          <div className="streakbox-icon-circle">
            <Flame className="icon-white" />
          </div>
          <div>
            <h3 className="streakbox-title">Code Streak</h3>
            <p className="streakbox-subtext">Keep the momentum going!</p>
          </div>
        </div>
        <div className="streakbox-header-right">
          <p className="streakbox-current">{currentStreak}</p>
          <p className="streakbox-current-label">days</p>
        </div>
      </div>

      <div className="streakbox-week">
        <div className="streakbox-week-header">
          <span>This Week</span>
          <span className="label-muted">Coding sessions</span>
        </div>
        <div className="streakbox-week-grid">
          {getStreakDays().map((day, index) => (
            <div key={index} className="streakbox-day">
              <div className={`streakbox-circle ${day.paired ? 'paired' : 'not-paired'}`}>
                {day.date}
              </div>
              <span className="streakbox-day-label">{day.day}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="streakbox-stats">
        <div className="streakbox-card">
          <Target className="icon-rose" />
          <p className="label-muted">Best Streak</p>
          <p className="streakbox-value">{longestStreak}</p>
        </div>
        <div className="streakbox-card">
          <Calendar className="icon-pink" />
          <p className="label-muted">This Month</p>
          <p className="streakbox-value">28</p>
        </div>
      </div>
    </div>
  );
};

export default StreakBox;