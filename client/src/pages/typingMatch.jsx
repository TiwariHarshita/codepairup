import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import API from "../services/api";
import "../style/matchingPage.css";

const TypingPair = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [matchedUser, setMatchedUser] = useState(null);
  const [roomId, setRoomId] = useState(null);
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    let polling = true;

    const pollForMatch = async () => {
      try {
        const res = await API.post("/typing/pair");

        if (res.status === 202) {
          console.log("⏳ Waiting for opponent...");
          if (polling) setTimeout(pollForMatch, 2000);
          return;
        }

        const { roomId, matchUser } = res.data;
        console.log("✅ Paired with:", matchUser?.name);
        setMatchedUser(matchUser);
        setRoomId(roomId);

        setTimeout(() => {
          navigate(`/typing/${roomId}`);
        }, 4000);
      } catch (err) {
        console.error("❌ Pairing failed", err);
        setError(err.response?.data?.message || "Something went wrong");
        setLoading(false);
      }
    };

    pollForMatch();

    return () => {
      polling = false;
    };
  }, [navigate]);

  return (
    <div className="match-page-container">
      <div className="terminal-border">
        <div className="scanlines">
          <div className="scanlines-overlay"></div>
          <div className="scanlines-gradient"></div>
        </div>

        <div className="terminal-header">
          <div className="terminal-status">
            <div className="status-left">
              <span className="status-online">● TYPING MODE</span>
              <span className="status-version">TYPEMATCH v1.2.3</span>
            </div>
            <span className="status-time">{new Date().toLocaleString().toUpperCase()}</span>
          </div>
        </div>

        <div className="terminal-main">
          {!matchedUser ? (
            <div className="match-init-section">
              <div className="system-status-box">
                <div className="status-label">PAIRING STATUS</div>
                <div className="status-title">LOOKING FOR A TYPING MATCH</div>
                <div className="status-desc">
                  {loading ? "SCANNING TYPERS ONLINE..." : "STANDBY MODE"}
                </div>
              </div>

              <div className="search-progress-box">
                <div className="progress-label">TYPING MATCH PROGRESS</div>
                <div className="progress-bar">
                  <div className={`progress-fill ${loading ? "fill-animate" : ""}`} />
                </div>
              </div>

              <button className="pair-button" disabled>
                {loading ? (
                  <div className="loading-flex">
                    <div className="loading-spinner"></div>
                    FINDING OPPONENT...
                  </div>
                ) : (
                  "WAITING..."
                )}
              </button>

              {error && (
                <div className="error-box">
                  <div className="error-code">ERROR CODE: 0xTYP1</div>
                  <div>{error}</div>
                </div>
              )}
            </div>
          ) : (
            <div className="match-profile-section">
              <div className="connection-header">
                <div className="connected-title">OPPONENT FOUND</div>
                <div className="connected-subtitle">TYPING DUEL LOADING</div>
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
                      <div className="avatar-model">MONKEYTYPE v2</div>
                      <div className="avatar-code-label">RACE ID</div>
                      <div className="avatar-code">{matchedUser.authCode || "TYPE-#000"}</div>
                    </div>
                  </div>

                  <div className="info-section">
                    <div>
                      <div className="info-label">NAME:</div>
                      <div className="info-value">{matchedUser.name}</div>
                    </div>
                    <div>
                      <div className="info-label">PREF. LANGUAGE:</div>
                      <div className="info-value">{matchedUser.language}</div>
                    </div>
                    <div>
                      <div className="info-label">TYPING LEVEL:</div>
                      <div className="info-value">{matchedUser.skillLevel}</div>
                    </div>

                    <div className="auth-box">
                      CONNECTION LOCKED. REDIRECTING TO TYPING ROOM IN 4 SECONDS.
                    </div>
                  </div>
                </div>

                <div className="profile-footer">
                  <div className="footer-tag">TYPING RACE INITIATED</div>
                  <div className="footer-redirect">LOADING SHARED WORD LIST...</div>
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

        <div className="terminal-footer">
          <div>ESC: EXIT | F1: HELP | F3: WARMUP</div>
          <div>NET: CONNECTED | TYPING ENGINE: v1.3 | DELAY: 0ms</div>
        </div>
      </div>

      {/* Corners */}
      <div className="corner top-left">┌─ TYPEMATCH ─┐</div>
      <div className="corner top-right">┌─ READY ─┐</div>
      <div className="corner bottom-left">└─ SEARCHING ─┘</div>
      <div className="corner bottom-right">└─ v1.2.3 ─┘</div>
    </div>
  );
};

export default TypingPair;