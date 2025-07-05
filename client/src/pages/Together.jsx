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
    <div className="match-page">
      {!matchedUser ? (
        <>
          <h2>Pair for Collaborative Coding</h2>
          <button onClick={handlePairNow} disabled={loading} className="pair-btn">
            {loading ? "Finding match..." : "Pair Now"}
          </button>
          {error && <div className="error">{error}</div>}
        </>
      ) : (
        <div className="matched-user">
          <h3>🎉 You’ve been paired with:</h3>
          <p><strong>Name:</strong> {matchedUser.name}</p>
          <p><strong>Language:</strong> {matchedUser.language}</p>
          <p>Redirecting to editor...</p>
        </div>
      )}
    </div>
  );
};

export default TogetherMatchPage;