import React, { useEffect, useRef, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { io } from "socket.io-client";
import axios from "axios";
import "../style/typingRoom.css";

const socket = io("http://localhost:5005", { withCredentials: true });

const TypingRoomPage = () => {
  const { roomId } = useParams();
  const navigate = useNavigate();
  const inputRef = useRef(null);

  const [words, setWords] = useState([]);
  const [input, setInput] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);

  const [startTime, setStartTime] = useState(null);
  const [timeLeft, setTimeLeft] = useState(60);
  const [timerRunning, setTimerRunning] = useState(false);

  const [correctCount, setCorrectCount] = useState(0);
  const [myWPM, setMyWPM] = useState(null);
  const [opponentWPM, setOpponentWPM] = useState(null);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    const fetchWords = async () => {
      const res = await axios.get("http://localhost:5005/api/words?count=50");
      setWords(res.data.words);
    };

    fetchWords();

    socket.emit("join-typing-room", roomId);

    socket.on("opponent-wpm", (wpm) => setOpponentWPM(wpm));
    socket.on("opponent-finished", () => setFinished(true));

    return () => socket.disconnect();
  }, [roomId]);

  useEffect(() => {
    let timer;
    if (timerRunning && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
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

  return (
    <div className="typing-wrapper">
      <div className="typing-header">🏁 Typing Match - Room {roomId}</div>
      <div className="typing-timer">⏱ Time Left: {timeLeft}s</div>

      <div className="words-box">
        {words.map((word, wordIdx) => (
          <span
            key={wordIdx}
            className={`word ${
              wordIdx === currentIndex
                ? "active"
                : wordIdx < currentIndex
                ? "completed"
                : ""
            }`}
          >
            {word.split("").map((char, charIdx) => {
              let letterClass = "letter";

              if (wordIdx === currentIndex && input[charIdx]) {
                letterClass += input[charIdx] === char ? " correct" : " incorrect";
              }

              return (
                <span key={charIdx} className={letterClass}>
                  {char}
                </span>
              );
            })}
          </span>
        ))}
      </div>

      <input
        ref={inputRef}
        type="text"
        className="typing-input"
        value={input}
        onChange={handleInputChange}
        disabled={finished}
        autoFocus
        placeholder="Start typing..."
      />

      {finished && (
        <div className="result-box">
          <p>Your WPM: {myWPM}</p>
          <p>Opponent WPM: {opponentWPM || "Waiting..."}</p>
          {myWPM && opponentWPM && (
            <h3>
              {myWPM > opponentWPM
                ? "🏆 You win!"
                : myWPM < opponentWPM
                ? "😢 You lost."
                : "🤝 It's a tie!"}
            </h3>
          )}
        </div>
      )}

      <button className="leave-btn" onClick={leaveRoom}>🚪 Leave Room</button>
    </div>
  );
};

export default TypingRoomPage;