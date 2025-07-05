// frontend/pages/TogetherRoom.jsx
import React, { useEffect, useRef, useState } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Editor from "@monaco-editor/react";
import socket from "../socket";
import "../style/roomPage.css";
// import { MathJax } from 'better-react-mathjax';

const TogetherRoom = () => {
  const { roomId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [code, setCode] = useState("// Start coding...");
  const [messages, setMessages] = useState([]);
  const [newMsg, setNewMsg] = useState("");
  const [language, setLanguage] = useState("javascript");
  const [output, setOutput] = useState("");
  const [typing, setTyping] = useState(false);
  const [opponentTyping, setOpponentTyping] = useState(false);
  const [question, setQuestion] = useState(location.state?.question || null);

  const chatEndRef = useRef(null);

  useEffect(() => {
    if (!user || !roomId) return;

    if (!socket.connected) socket.connect();

    socket.emit("join-room", { roomId, user: user.name });

    socket.on("code-change", setCode);
    socket.on("chat-message", (msg) => setMessages((prev) => [...prev, msg]));
    socket.on("opponent-typing", () => {
      setOpponentTyping(true);
      setTimeout(() => setOpponentTyping(false), 1500);
    });

    return () => {
      socket.off("code-change");
      socket.off("chat-message");
      socket.off("opponent-typing");
    };
  }, [roomId, user]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleCodeChange = (value) => {
    setCode(value);
    socket.emit("code-change", { roomId, code: value });
  };

  const handleSendMessage = () => {
    if (!newMsg.trim()) return;
    const msg = { text: newMsg, sender: user.name, timestamp: new Date() };
    socket.emit("chat-message", { roomId, message: msg });
    setMessages((prev) => [...prev, msg]);
    setNewMsg("");
  };

  const handleTyping = () => {
    if (!typing) {
      setTyping(true);
      socket.emit("typing", roomId);
      setTimeout(() => setTyping(false), 1000);
    }
  };

  const runCode = async () => {
    const res = await fetch("https://judge0-ce.p.rapidapi.com/submissions?base64_encoded=false&wait=true", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-RapidAPI-Key": "<YOUR_JUDGE0_API_KEY>",
        "X-RapidAPI-Host": "judge0-ce.p.rapidapi.com"
      },
      body: JSON.stringify({
        source_code: code,
        language_id: language === "javascript" ? 63 : 71,
      }),
    });
    const result = await res.json();
    setOutput(result.stdout || result.stderr || "No output");
  };

  return (
    <div className="room-wrapper">
      <nav className="navbar">👩‍💻 TogetherRoom</nav>
      <div className="main-layout">
        <div className="left-panel">
          {question && (
            <div className="question-box">
              <p><strong>Rating:</strong> {question.rating}</p>
              <h4>{question.name}</h4>
             
  <div dangerouslySetInnerHTML={{ __html: question.description }} />
              <p><strong>Input Example:</strong></p>
              <pre>{question.inputExample || "Not provided"}</pre>
              <p><strong>Output Example:</strong></p>
              <pre>{question.outputExample || "Not provided"}</pre>
              <a href={question.url} target="_blank" rel="noopener noreferrer">🔗 View on Codeforces</a>
            </div>
          )}

          <Editor
            height="400px"
            language={language}
            theme="vs-dark"
            value={code}
            onChange={handleCodeChange}
          />
          <div className="editor-controls">
            <button onClick={runCode}>▶️ Run</button>
            <button onClick={() => navigate("/dashboard")}>🚪 Leave</button>
          </div>
          <div className="output-box">
            <h4>Output</h4>
            <pre>{output}</pre>
          </div>
        </div>

        <div className="chat-panel">
          <div className="chat-header">💬 Chat {opponentTyping && <span>✍️ Typing...</span>}</div>
          <div className="chat-box">
            {messages.map((m, i) => (
              <div key={i}><strong>{m.sender}:</strong> {m.text}</div>
            ))}
            <div ref={chatEndRef}></div>
          </div>
          <div className="chat-input">
            <input
              type="text"
              value={newMsg}
              onChange={(e) => setNewMsg(e.target.value)}
              onKeyDown={handleTyping}
              placeholder="Type a message..."
            />
            <button onClick={handleSendMessage}>Send</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TogetherRoom;