import React, { useEffect } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Login from "./pages/Auth/Login";
import Signup from "./pages/Auth/Signup";
import NotFound from "./pages/NotFound";
import Income from "./pages/Dashboard/Income";
import Expense from "./pages/Dashboard/Expense";
import { checkAuth } from "./store/authSlice";
import { ToastContainer } from "react-toastify";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "./store/store";
import PrivateRoutes from "./components/PrivateRoutes";
import Home from "./pages/Dashboard/Home";

const App = () => {
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    dispatch(checkAuth());
  }, []);

  return (
    <BrowserRouter>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        closeOnClick
        pauseOnHover
      />
      <Routes>
        <Route
          path="/"
          element={
            //NAVIGATE TO /DASHBOARD IF SOMEONE GOES TO ROOT
            <Navigate to="/dashboard" />
          }
        />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route
          path="/dashboard"
          element={
            <PrivateRoutes>
              <Home />
            </PrivateRoutes>
          }
        />
        <Route
          path="/income"
          element={
            <PrivateRoutes>
              <Income />
            </PrivateRoutes>
          }
        />
        <Route
          path="/expenses"
          element={
            <PrivateRoutes>
              <Expense />
            </PrivateRoutes>
          }
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
