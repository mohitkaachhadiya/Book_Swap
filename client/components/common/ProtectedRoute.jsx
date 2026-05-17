import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import Loader from "./Loader";

const ProtectedRoute = () => {
  const { user, loading } = useAuth();

  if (loading) return <Loader message="Checking session..." />;
  return user ? <Outlet /> : <Navigate to="/" replace />;
};

export default ProtectedRoute;

