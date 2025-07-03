import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import API from "../services/api";
import "../style/matchingPage.css";

const MatchPage = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [matchedUser, setMatchedUser] = useState(null);
  const [roomId, setRoomId] = useState(null);

  const navigate = useNavigate();
  const { user } = useAuth();

  const handlePairNow = async () => {
    setLoading(true);
    setError("");
    setMatchedUser(null);
    setRoomId(null);

    try {
      const res = await API.post("/match/pair");
      const { roomId, matchUser } = res.data;

      console.log("Matched with:", matchUser); // ✅ confirm it's working
      setMatchedUser(matchUser);
      setRoomId(roomId);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (matchedUser && roomId) {
      const timer = setTimeout(() => {
        navigate(`/typing/${roomId}`);
      }, 3000); // Delay redirection after info shown
      return () => clearTimeout(timer);
    }
  }, [matchedUser, roomId]);

  return (
    <div className="match-page">
      {!matchedUser ? (
        <>
          <h2>Find a Coding Partner</h2>
          <button onClick={handlePairNow} className="pair-btn" disabled={loading}>
            {loading ? "Finding..." : "Pair Now"}
          </button>
          {error && <div className="error">{error}</div>}
        </>
      ) : (
        <div className="matched-user">
          <h3>🎉 You’ve been paired with:</h3>
          <p><strong>Name:</strong> {matchedUser.name}</p>
          <p><strong>Language:</strong> {matchedUser.language}</p>
          <p><strong>Skill Level:</strong> {matchedUser.skillLevel}</p>
          <p>Redirecting to your session...</p>
        </div>
      )}
    </div>
  );
};

export default MatchPage;