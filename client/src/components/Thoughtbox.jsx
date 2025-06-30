import React, { useState } from 'react';
import { MessageCircle, Send } from 'lucide-react';
import '../style/ThoughtBox.css';

const ThoughtBox = () => {
  const [thought, setThought] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Sharing thought:', thought);
    setThought('');
  };

  return (
    <div className="thoughtbox-container">
      {/* Header */}
      <div className="thoughtbox-header">
        <div className="thoughtbox-icon-circle">
          <MessageCircle className="icon-white" />
        </div>
        <div>
          <h3 className="thoughtbox-title">Daily Thought</h3>
          <p className="thoughtbox-subtext">Share what's on your coding mind</p>
        </div>
      </div>

      {/* Thought Form */}
      <form onSubmit={handleSubmit} className="thoughtbox-form">
        <textarea
          value={thought}
          onChange={(e) => setThought(e.target.value)}
          placeholder="What programming concept are you exploring today? Share your thoughts with the community..."
          className="thoughtbox-textarea"
        />
        <div className="thoughtbox-footer">
          <span className="thoughtbox-charcount">{thought.length}/280</span>
          <button
            type="submit"
            disabled={!thought.trim()}
            className="thoughtbox-submit"
          >
            <Send className="icon-white small" />
            <span>Share</span>
          </button>
        </div>
      </form>
    </div>
  );
};

export default ThoughtBox;