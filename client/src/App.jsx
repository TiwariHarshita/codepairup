import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import MatchPage from "./pages/MatchPage";
import Room from "./pages/Room";
import Leaderboard from "./pages/Leaderboard";
import Onboarding from "./components/onboardingform";
import { useAuth } from "./context/AuthContext";

const App = () => {
  const { user, loading } = useAuth();

  if (loading) return <p className="text-center mt-20">Loading...</p>;

  return (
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
          path="/leaderboard"
          element={user ? <Leaderboard /> : <Navigate to="/login" />}
        />
      </Routes>
    </Router>
  );
};

export default App;