import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import MatchPage from "./pages/MatchPage";
import Room from "./pages/Room";
import Leaderboard from "./pages/Leaderboard";
import Onboarding from "./components/onboardingform";
import TypingRoom from "./pages/typingMatch"; // ✅ Typing Game Room
import TypingPair from "./pages/TypingPair";  // ✅ Typing Pairing Page
import TogetherMatch from "./pages/Together"; // ✅ Coding Pairing Page
import TogetherRoom from "./pages/TogetherRoom";   // ✅ Collaborative Room
import { useAuth } from "./context/AuthContext";
import  ProfilePage from './components/Profile';    
// import { MathJaxContext } from 'better-react-mathjax';

// const config = {
//   loader: { load: ["[tex]/require", "[tex]/ams"] },
//   tex: {
//     packages: { "[+]": ["require", "ams"] },
//     inlineMath: [['$', '$'], ['\\(', '\\)']],
//     displayMath: [['$$', '$$'], ['\\[', '\\]']],
//   },
// };


const App = () => {
  const { user, loading } = useAuth();

  if (loading) return <p className="text-center mt-20">Loading...</p>;

  return (
    // <MathJaxContext config={config}>
    <Router key={user?.isProfileComplete}>
      <Routes>
        <Route
          path="/"
          element={
            user
              ? user.isProfileComplete
                ? <Navigate to="/dashboard" />
                : <Navigate to="/onboarding" />
              : <Navigate to="/login" />
          }
        />
        <Route
          path="/login"
          element={
            !user
              ? <Login />
              : user.isProfileComplete
              ? <Navigate to="/dashboard" />
              : <Navigate to="/onboarding" />
          }
        />
        <Route
          path="/register"
          element={
            !user
              ? <Register />
              : user.isProfileComplete
              ? <Navigate to="/dashboard" />
              : <Navigate to="/onboarding" />
          }
        />
        <Route
          path="/onboarding"
          element={user ? <Onboarding /> : <Navigate to="/login" />}
        />
        <Route
          path="/dashboard"
          element={
            user
              ? user.isProfileComplete
                ? <Dashboard />
                : <Navigate to="/onboarding" />
              : <Navigate to="/login" />
          }
        />
        <Route
          path="/pair"
          element={user ? <MatchPage /> : <Navigate to="/login" />}
        />
        <Route
          path="/room/:roomId"
          element={user ? <Room /> : <Navigate to="/login" />}
        />
        <Route
          path="/typingspree"
          element={user ? <TypingRoom /> : <Navigate to="/login" />}
        />
        <Route
          path="/typing/:roomId"
          element={user ? <TypingPair /> : <Navigate to="/login" />}
        />
        <Route
          path="/together"
          element={user ? <TogetherMatch /> : <Navigate to="/login" />}
        />
        <Route
          path="/together/:roomId"
          element={user ? <TogetherRoom /> : <Navigate to="/login" />}
        />
        <Route
          path="/leaderboard"
          element={user ? <Leaderboard /> : <Navigate to="/login" />}
        />
        <Route path="/profile" element={<ProfilePage />} />
      </Routes>
    </Router>
    // </MathJaxContext>
  );
};

export default App;
