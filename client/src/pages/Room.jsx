import React, { useEffect, useRef, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import socket from "../socket"; // shared socket instance
import { useAuth } from "../context/AuthContext";
import "../style/roomPage.css";

const RoomPage = () => {
  const { roomId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [messages, setMessages] = useState([]);
  const [newMsg, setNewMsg] = useState("");
  const [timeLeft, setTimeLeft] = useState(15 * 60);
  const chatEndRef = useRef(null);

  useEffect(() => {
    if (!user) return;

    if (!socket.connected) socket.connect();
    socket.emit("join-room", { roomId, user: user.name });

    socket.on("chat-message", (msg) => {
      console.log("📩 Incoming message:", msg);
      setMessages((prev) => [...prev, msg]);
    });

    return () => {
      socket.off("chat-message"); // remove only listener
    };
  }, [roomId, user]);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = () => {
    if (newMsg.trim() === "") return;

    const msg = {
      text: newMsg,
      sender: user.name,
      timestamp: new Date(),
    };

    socket.emit("chat-message", { roomId, message: msg });
    setNewMsg(""); // ✅ don't manually push to local
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div className="room-wrapper dark modern">
      <nav className="navbar">CodePairUp</nav>
      <div className="main-layout">
        <div className="left-panel cf-panel">
          <div className="question-box cf-message">
            <h3>🚀 Codeforces Challenge</h3>
            <p>
              You’ve been redirected to a Codeforces problem!<br />
              Don’t forget to come back here to discuss with your opponent once you’re done. 🧠
            </p>
            <button
              className="cf-link-btn"
              onClick={() =>
                window.open("https://codeforces.com/problemset/problem/1879/A", "_blank")
              }
            >
              Open Codeforces Problem
            </button>
          </div>

          <div className="editor-controls">
            <button onClick={() => navigate("/dashboard")}>🚪 Leave</button>
          </div>
        </div>

        <div className="chat-panel">
          <div className="chat-header">💬 Chat</div>
          <div className="chat-box">
            {messages.map((m, i) => (
              <div key={i} className="chat-msg">
                <strong>{m.sender}:</strong> {m.text}
              </div>
            ))}
            <div ref={chatEndRef}></div>
          </div>
          <div className="chat-input">
            <input
              type="text"
              value={newMsg}
              onChange={(e) => setNewMsg(e.target.value)}
              placeholder="Type a message..."
            />
            <button onClick={handleSendMessage}>Send</button>
          </div>
          <div className="timer">⏳ {formatTime(timeLeft)}</div>
        </div>
      </div>
    </div>
  );
};

export default RoomPage;