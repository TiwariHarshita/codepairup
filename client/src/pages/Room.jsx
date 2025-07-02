import React, { useEffect, useRef, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { io } from "socket.io-client";
import Editor from "@monaco-editor/react";
import API from "../services/api";
import "../style/roomPage.css";

const socket = io("http://localhost:5005", { withCredentials: true });

const RoomPage = () => {
  const { roomId } = useParams();
  const navigate = useNavigate();
  const [code, setCode] = useState("// Start coding...");
  const [messages, setMessages] = useState([]);
  const [newMsg, setNewMsg] = useState("");
  const [question, setQuestion] = useState(null);
  const [timeLeft, setTimeLeft] = useState(15 * 60);
  const [darkMode, setDarkMode] = useState(true);
  const [theme, setTheme] = useState("modern");
  const [showFullQuestion, setShowFullQuestion] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    socket.emit("join-room", { roomId, user: "Anonymous" });
    socket.on("code-change", (incomingCode) => setCode(incomingCode));
    socket.on("chat-message", (msg) => setMessages((prev) => [...prev, msg]));
    return () => socket.disconnect();
  }, [roomId]);

  useEffect(() => {
    const timer = setInterval(() => setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0)), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    const fetchQuestion = async () => {
      try {
        const res = await API.get("/match/random-question");
        setQuestion(res.data);
      } catch (err) {
        console.error("Error fetching question", err);
      }
    };
    fetchQuestion();
  }, []);

  const handleEditorChange = (value) => {
    setCode(value);
    socket.emit("code-change", { roomId, code: value });
  };

  const handleSendMessage = () => {
    if (newMsg.trim() === "") return;
    const msg = { text: newMsg, sender: "You", timestamp: new Date() };
    socket.emit("chat-message", { roomId, message: msg });
    setMessages((prev) => [...prev, msg]);
    setNewMsg("");
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div className={`room-wrapper ${darkMode ? "dark" : "light"} ${theme}`}>
      <nav className="navbar">CodePairUp</nav>
      <div className="main-layout">
        <div className="left-panel">
          <div className="question-box" onClick={() => setShowFullQuestion(!showFullQuestion)}>
            <h3>🧠 Coding Question</h3>
            {question ? (
              <>
                <h4>{question.title}</h4>
                {showFullQuestion && <p>{question.description}</p>}
              </>
            ) : (
              <p>Loading...</p>
            )}
          </div>

          <Editor
            height="100%"
            defaultLanguage="javascript"
            theme={darkMode ? "vs-dark" : "light"}
            value={code}
            onChange={handleEditorChange}
            options={{ readOnly: timeLeft === 0 }}
          />

          <div className="editor-controls">
            <button onClick={() => alert("Run")}>▶️ Run</button>
            <button onClick={() => alert("Submit")}>✅ Submit</button>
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