import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => (
  <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-100 to-purple-200">
    <div className="text-8xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600 mb-4">
      404
    </div>
    <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
      Page Not Found
    </h1>
    <p className="text-lg text-gray-600 mb-8 text-center max-w-md">
      Oops! The page you are looking for does not exist or has been moved.
    </p>
    <Link
      to="/dashboard"
      className="px-6 py-2 rounded bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold shadow hover:from-blue-600 hover:to-purple-700 transition"
    >
      Go to Dashboard
    </Link>
  </div>
);

export default NotFound;
