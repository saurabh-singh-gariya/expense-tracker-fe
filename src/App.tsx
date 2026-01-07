import React, { useEffect } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Login from "./pages/Auth/Login";
import Signup from "./pages/Auth/Signup";
import NotFound from "./pages/NotFound";
import Income from "./pages/Dashboard/Income";
import Expense from "./pages/Dashboard/Expense";
import Investment from "./pages/Dashboard/Investment";
import History from "./pages/Dashboard/History";
import { checkAuth } from "./store/authSlice";
import { setTheme } from "./store/themeSlice";
import { ToastContainer } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "./store/store";
import PrivateRoutes from "./components/PrivateRoutes";
import Home from "./pages/Dashboard/Home";

const App = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { isDarkMode } = useSelector((state: RootState) => state.theme);

  useEffect(() => {
    dispatch(checkAuth());
    // Initialize theme from localStorage or system preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      dispatch(setTheme(savedTheme === 'dark'));
    } else {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      dispatch(setTheme(prefersDark));
    }
  }, [dispatch]);

  // Sync theme class with Redux state
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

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
        <Route
          path="/investments"
          element={
            <PrivateRoutes>
              <Investment />
            </PrivateRoutes>
          }
        />
        <Route
          path="/history"
          element={
            <PrivateRoutes>
              <History />
            </PrivateRoutes>
          }
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
