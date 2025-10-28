import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ isAuthenticated, hasPayment, children }) => {
  if (!isAuthenticated) {
    return <Navigate to="/" replace />; // redirect to login
  }
  if (!hasPayment) {
    return <Navigate to="/payment" replace />; // redirect to payment
  }
  return children;
};

export default ProtectedRoute;
