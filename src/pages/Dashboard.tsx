import React from "react";
import axiosInstance from "../api/axiosConfig";

const Dashboard = () => {
  const handleRefreshToken = async () => {
    // Call the API to refresh the token
    try {
      const response = await axiosInstance.get("/auth/refresh-token");
      console.log("New token:", response.data.token);
    } catch {
      console.error("Failed to refresh token");
    }
  };

  return (
    <div>
      <button onClick={handleRefreshToken}>Refresh Token</button>
    </div>
  );
};

export default Dashboard;
