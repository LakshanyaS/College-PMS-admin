import React from "react";
import { useNavigate } from "react-router-dom";

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-5 py-10">
      <div className="max-w-md w-full space-y-8 text-center">
        <h1 className="text-3xl font-bold text-indigo-600">
          College Placement System
        </h1>
        <p className="text-gray-600">Find Your Dream Job Easily</p>

        <img
          src="/src/assets/placement.jpg"
          alt="Placement"
          className="h-64 w-full object-contain mx-auto"
        />

        <div className="space-y-4 mt-6">
          <button
            onClick={() => navigate("/login")}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-md transition duration-200"
          >
            Login
          </button>

          <button
            onClick={() => navigate("/register")}
            className="w-full border border-indigo-600 text-indigo-600 hover:bg-indigo-50 font-semibold py-3 rounded-md transition duration-200"
          >
            Register
          </button>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
