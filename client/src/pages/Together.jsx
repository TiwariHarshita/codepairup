import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import API from "../services/api";
import "../style/matchingPage.css";

const TogetherMatchPage = () => {
  const [loading, setLoading] = useState(false);
  const [matchedUser, setMatchedUser] = useState(null);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { user } = useAuth();

  const handlePairNow = async () => {
    setLoading(true);
    setMatchedUser(null);
    setError("");

    try {
      const res = await API.post("/match/together");
      const { roomId, matchUser, question } = res.data;

      setMatchedUser(matchUser);
      setTimeout(() => {
        navigate(`/together/${roomId}`, { state: { question } });
      }, 3000);
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="match-page-container">
      <div className="terminal-border">
        {/* Scanline & pulse background */}
        <div className="scanlines">
          <div className="scanlines-overlay"></div>
          <div className="scanlines-gradient"></div>
        </div>

        {/* Header */}
        <div className="terminal-header">
          <div className="terminal-status">
            <div className="status-left">
              <span className="status-online">● SYSTEM ONLINE</span>
              <span className="status-version">CODEPAIR v2.1.0</span>
            </div>
            <span className="status-time">{new Date().toLocaleString().toUpperCase()}</span>
          </div>
        </div>

        {/* Main Content */}
        <div className="terminal-main">
          {!matchedUser ? (
            <div className="match-init-section">
              <div className="system-status-box">
                <div className="status-label">SYSTEM STATUS</div>
                <div className="status-title">PEER MATCHING PROTOCOL INITIALIZED</div>
                <div className="status-desc">
                  {loading ? "SCANNING NETWORK..." : "READY FOR CONNECTION"}
                </div>
              </div>

              <div className="search-progress-box">
                <div className="progress-label">SEARCH PROGRESS</div>
                <div className="progress-bar">
                  <div className={`progress-fill ${loading ? "fill-animate" : ""}`} />
                </div>
              </div>

              <button
                className="pair-button"
                onClick={handlePairNow}
                disabled={loading}
              >
                {loading ? (
                  <div className="loading-flex">
                    <div className="loading-spinner"></div>
                    FINDING PARTNER...
                  </div>
                ) : (
                  "INITIATE PAIRING SEQUENCE"
                )}
              </button>

              {error && (
                <div className="error-box">
                  <div className="error-code">ERROR CODE: 0x001</div>
                  <div>{error}</div>
                </div>
              )}
            </div>
          ) : (
            <div className="match-profile-section">
              <div className="connection-header">
                <div className="connected-title">CONNECTION ESTABLISHED</div>
                <div className="connected-subtitle">PEER IDENTIFICATION PROTOCOL ACTIVE</div>
              </div>

              <div className="profile-card profile-content">
                <div className="profile-grid">
                  <div className="avatar-section">
                    <img
                      className="avatar-image avatar-filter"
                      src={matchedUser.avatar || "https://via.placeholder.com/300"}
                      alt={matchedUser.name}
                    />
                    <div className="avatar-info">
                      <div className="avatar-model">NEXUS 9 SRS</div>
                      <div className="avatar-code-label">SEC CODE</div>
                      <div className="avatar-code">{matchedUser.authCode || "####-K-####"}</div>
                    </div>
                  </div>

                  <div className="info-section">
                    <div>
                      <div className="info-label">CODENAME:</div>
                      <div className="info-value">{matchedUser.name}</div>
                    </div>
                    <div>
                      <div className="info-label">SECTOR:</div>
                      <div className="info-value">{matchedUser.sector || "UNKNOWN"}</div>
                    </div>
                    <div>
                      <div className="info-label">SPECIALIZATION:</div>
                      <div className="info-value">{matchedUser.language}</div>
                    </div>
                    <div>
                      <div className="info-label">CLEARANCE LEVEL:</div>
                      <div className="info-value">{matchedUser.skillLevel}</div>
                    </div>
                    <div className="auth-box">
                      AUTHORIZATION GRANTED TO THIS USER FOR SECURE COLLABORATION PROTOCOLS UNDER OPS.
                    </div>
                  </div>
                </div>

                <div className="profile-footer">
                  <div className="footer-tag">PROPERTY OF CODEPAIR CORPORATION</div>
                  <div className="footer-redirect">ESTABLISHING SECURE CONNECTION... REDIRECTING IN 5 SECONDS</div>
                  <div className="footer-dots">
                    <div className="dot"></div>
                    <div className="dot delay-100"></div>
                    <div className="dot delay-200"></div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Terminal Footer */}
        <div className="terminal-footer">
          <div>F1: HELP | F2: CONFIG | ESC: EXIT</div>
          <div>MEM: 512MB | CPU: 2.4GHZ | NET: ONLINE</div>
        </div>
      </div>

      {/* Corner Labels */}
      <div className="corner top-left">┌─ TERMINAL ─┐</div>
      <div className="corner top-right">┌─ SECURE ─┐</div>
      <div className="corner bottom-left">└─ ACTIVE ─┘</div>
      <div className="corner bottom-right">└─ v2.1.0 ─┘</div>
    </div>
  );
};
export default TogetherMatchPage;