import React from "react";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import Login from "./Components/Login";
import Payment from "./Components/Payment";
import Dashboard from "./Components/Dashboard";
import ForgotPassword from "./Components/ForgotPassword";
import Register from "./Components/Register";
import CollegeInfo from "./Components/CollegeInfo";
import DashboardHome from "./Components/DashboardHome";
import SeatUpdate from "./Components/SeatUpdate";

function ProtectedRoute({ children }) {
  const isAuthenticated = localStorage.getItem("PortalLogin") === "Success";
  return isAuthenticated ? children : <Navigate to="/" replace />;
}

function App() {
  const navigate = useNavigate();

  const handleLogin = (success) => {
  if (success) {
    localStorage.setItem("PortalLogin", "Success");
    navigate("/dashboard");
    window.location.reload();
  }
};
  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<Login onLogin={handleLogin} />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />

      {/* Protected routes */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard onLogout={handleLogout} />
          </ProtectedRoute>
        }
      >
        <Route index element={<DashboardHome />} /> {/* default page */}
        <Route path="college-info" element={<CollegeInfo />} />
        <Route path="seat-update" element={<SeatUpdate />} />
      </Route>
    </Routes>
  );
}

export default App;
