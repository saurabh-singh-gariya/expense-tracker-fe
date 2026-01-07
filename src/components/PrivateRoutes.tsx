import React from "react";
import { useSelector } from "react-redux";
import type { RootState } from "../store/store";
import { Navigate } from "react-router-dom";
import DashboardShimmer from "./DashboardShimmer";

interface PrivateRoutesProps {
  children: React.ReactNode;
}

const PrivateRoutes = ({ children }: PrivateRoutesProps) => {
  const { isAuthenticated, checkingAuth } = useSelector(
    (state: RootState) => state.auth
  );
  if (checkingAuth) return <DashboardShimmer />;
  if (!isAuthenticated) return <Navigate to="/login" />;
  return children;
};

export default PrivateRoutes;
