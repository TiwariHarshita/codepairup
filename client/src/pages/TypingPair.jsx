import React, { useEffect, useRef, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { io } from "socket.io-client";
import { Monitor, Clock, Trophy, Users, Code2 } from "lucide-react";
import axios from "axios";
import "../style/typingRoomm.css";

const socket = io("http://localhost:5005", { withCredentials: true });

const TypingRoomPage = () => {
  const { roomId } = useParams();
  const navigate = useNavigate();
  const inputRef = useRef(null);

  const [words, setWords] = useState([]);
  const [input, setInput] = useState("");
  const [opponentInput, setOpponentInput] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [opponentIndex, setOpponentIndex] = useState(0);
  const [startTime, setStartTime] = useState(null);
  const [timeLeft, setTimeLeft] = useState(60);
  const [timerRunning, setTimerRunning] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [myWPM, setMyWPM] = useState(null);
  const [opponentWPM, setOpponentWPM] = useState(null);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (!roomId) return;

    socket.emit("join-typing-room", roomId);

    const handleWords = (sharedWords) => {
      console.log("📝 Received shared words:", sharedWords);
      setWords(sharedWords);
    };

    socket.on("shared-words", handleWords);
    socket.on("opponent-input", ({ input, currentIndex }) => {
      setOpponentInput(input);
      setOpponentIndex(currentIndex || 0);
    });
    socket.on("opponent-wpm", (wpm) => setOpponentWPM(wpm));
    socket.on("opponent-finished", () => setFinished(true));
    socket.on("opponent-left", () => {
      alert("🚨 Opponent left the room.");
      setFinished(true);
      setTimeout(() => navigate("/dashboard"), 3000);
    });

    return () => {
      socket.off("shared-words", handleWords);
      socket.off("opponent-input");
      socket.off("opponent-wpm");
      socket.off("opponent-finished");
      socket.off("opponent-left");
    };
  }, [roomId]);

  useEffect(() => {
    let timer;
    if (timerRunning && timeLeft > 0) {
      timer = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
    } else if (timeLeft === 0 && !finished) {
      finishTest();
    }
    return () => clearInterval(timer);
  }, [timerRunning, timeLeft, finished]);

  const handleInputChange = (e) => {
    const val = e.target.value;

    if (!timerRunning) {
      setStartTime(Date.now());
      setTimerRunning(true);
    }

    socket.emit("opponent-input", {
      roomId,
      input: val,
      currentIndex,
    });

    if (val.endsWith(" ")) {
      const typed = val.trim();
      if (typed === words[currentIndex]) {
        setCorrectCount((prev) => prev + 1);
      }
      setCurrentIndex((prev) => prev + 1);
      setInput("");
    } else {
      setInput(val);
    }
  };

  const finishTest = () => {
    setFinished(true);
    setTimerRunning(false);
    const timeTaken = (Date.now() - startTime) / 60000;
    const wpm = Math.round(correctCount / timeTaken) || 0;
    setMyWPM(wpm);
    socket.emit("typing-finished", { roomId, wpm });
  };

  const leaveRoom = () => {
    socket.disconnect();
    navigate("/dashboard");
  };

  const renderTypingBox = (currentInput, highlightIndex, isOpponent = false) => (
    <div className={`retro-typing-display ${isOpponent ? "opponent-display" : ""}`}>
      <div className="display-header">
        <div className="display-title">
          <Code2 size={16} />
          <span>{isOpponent ? "OPPONENT.EXE" : "TYPING.EXE"}</span>
        </div>
        <div className="display-controls">
          <div className="control-btn minimize">_</div>
          <div className="control-btn maximize">□</div>
          <div className="control-btn close">×</div>
        </div>
      </div>
      <div className="words-container">
        {words.map((word, idx) => (
          <span
            key={idx}
            className={`retro-word ${idx === highlightIndex
                ? "active-word"
                : idx < highlightIndex
                  ? "completed-word"
                  : ""
              }`}
          >
            {word.split("").map((char, i) => {
              let letterClass = "retro-letter";
              if (idx === highlightIndex && currentInput[i]) {
                letterClass +=
                  currentInput[i] === char ? " correct-char" : " incorrect-char";
              }
              return (
                <span key={i} className={letterClass}>
                  {char}
                </span>
              );
            })}
            <span className="word-space"> </span>
          </span>
        ))}
      </div>
    </div>
  );

  return (
    <div className="retro-desktop">
      <div className="retro-taskbar">
        <div className="start-button">
          <span>Start</span>
        </div>
        <div className="taskbar-time">{new Date().toLocaleTimeString()}</div>
      </div>

      <div className="retro-window">
        <div className="window-header">
          <div className="window-title">
            <Monitor size={16} />
            <span>TypeRace Challenge - Room {roomId}</span>
          </div>
          <div className="window-controls">
            <button className="control-btn minimize">_</button>
            <button className="control-btn maximize">□</button>
            <button className="control-btn close" onClick={leaveRoom}>×</button>
          </div>
        </div>

        <div className="window-content">
          <div className="status-bar">
            <div className="status-section">
              <Clock size={14} />
              <span>Time: {timeLeft}s</span>
            </div>
            <div className="status-section">
              <Users size={14} />
              <span>WPM: {myWPM || "--"}</span>
            </div>
            <div className="status-section">
              <Trophy size={14} />
              <span>Opponent: {opponentWPM || "--"}</span>
            </div>
          </div>

          <div className="split-container">
            <div className="screen-half">
              <div className="screen-label">
                <div className="label-text">YOUR TERMINAL</div>
                <div className="connection-indicator active"></div>
              </div>
              {renderTypingBox(input, currentIndex)}
              <div className="input-container">
                <div className="input-prompt">C:\\TYPING&gt;</div>
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  className="retro-input"
                  onChange={handleInputChange}
                  disabled={finished}
                  autoFocus
                  placeholder="Type here..."
                />
              </div>
            </div>

            <div className="screen-half">
              <div className="screen-label">
                <div className="label-text">OPPONENT TERMINAL</div>
                <div className="connection-indicator active"></div>
              </div>
              {renderTypingBox(opponentInput, opponentIndex, true)}
              <div className="input-container">
                <div className="input-prompt">C:\\TYPING&gt;</div>
                <div
                  className="opponent-cursor"
                  contentEditable={false}
                  tabIndex={-1}
                  style={{ pointerEvents: "none", userSelect: "none" }}
                >
                  {opponentInput}
                  <span className="blinking-cursor">|</span>
                </div>
              </div>
            </div>
          </div>

          {finished && (
            <div className="results-dialog">
              <div className="dialog-header">
                <Trophy size={16} />
                <span>Race Complete!</span>
              </div>
              <div className="results-content">
                <div className="result-row">
                  <span>Your Speed:</span>
                  <span className="result-value">{myWPM} WPM</span>
                </div>
                <div className="result-row">
                  <span>Opponent Speed:</span>
                  <span className="result-value">{opponentWPM || "Waiting..."} WPM</span>
                </div>
                {myWPM && opponentWPM && (
                  <div className="winner-announcement">
                    {myWPM > opponentWPM
                      ? "🏆 VICTORY!"
                      : myWPM < opponentWPM
                        ? "💀 DEFEAT"
                        : "🤝 TIE GAME"}
                  </div>
                )}
              </div>
              <div className="dialog-buttons">
                <button className="retro-button" onClick={leaveRoom}>
                  Exit Room
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TypingRoomPage;