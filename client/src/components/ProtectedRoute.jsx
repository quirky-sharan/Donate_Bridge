import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children, role }) {
  const token = localStorage.getItem("token");
  const stored = localStorage.getItem("user");

  if (!token || !stored) return <Navigate to="/login" />;

  const user = JSON.parse(stored);

  if (role && user.role !== role) return <Navigate to="/" />;

  return children;
}