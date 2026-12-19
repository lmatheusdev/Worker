import { Navigate } from "react-router-dom";

import { useAuth } from "@/Context/useAuth";
import Spinner from "@/Componentes/Spinner";

export const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <Spinner />;
  }

  if (!user) {
    return <Navigate to="/auth/login" replace />;
  }

  return children;
};