// components/ProtectedRoute.tsx
import { useAuth } from "../context/AuthContext";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({
  children,
}: {
  children: JSX.Element;
}) {
  const { currentUser } = useAuth();

  return currentUser ? children : <Navigate to="/login" />;
}
