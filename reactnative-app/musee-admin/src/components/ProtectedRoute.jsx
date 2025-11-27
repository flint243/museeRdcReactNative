/*
 *   Copyright (c) 2025 
 *   All rights reserved.
 */
import { Navigate } from "react-router";
import { useAuth } from "../auth/useAuth";

export default function ProtectedRoute({ children }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/" />;
  if (!user.roles.includes("ROLE_ADMIN")) return <Navigate to="/unauthorized" />;
  return children;
}
