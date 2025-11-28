import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const ResetPassword = () => {
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const email = localStorage.getItem("reset_email");
  const otp = localStorage.getItem("reset_otp");

  const handleReset = async (e) => {
    e.preventDefault();
    setMessage("");
    try {
      const res = await axios.post("http://localhost:5000/reset-password", {
        email,
        otp,
        password,
      });
      setMessage(res.data.message);
      localStorage.removeItem("reset_email");
      localStorage.removeItem("reset_otp");
      setTimeout(() => {
        navigate("/login");
      }, 2000);
    } catch (err) {
      setMessage(err.response?.data?.error || "Reset failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 px-4">
      <form
        onSubmit={handleReset}
        className="w-full max-w-sm bg-white p-8 rounded-2xl shadow-2xl"
      >
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Reset Password
        </h2>

        <input
          type="password"
          placeholder="New Password"
          className="w-full px-4 py-3 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button
          type="submit"
          className="w-full bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700 transition duration-300"
        >
          Reset Password
        </button>

        {message && (
          <p className="mt-4 text-sm text-center text-green-600 font-medium">
            {message}
          </p>
        )}
      </form>
    </div>
  );
};

export default ResetPassword;
