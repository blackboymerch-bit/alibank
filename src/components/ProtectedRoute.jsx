import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");
  const pinVerified = localStorage.getItem("pinVerified");

  if (!token) {
    return <Navigate to="/" replace />;
  }

  if (!pinVerified) {
    return <Navigate to="/verify-pin" replace />;
  }

  return children;
}
