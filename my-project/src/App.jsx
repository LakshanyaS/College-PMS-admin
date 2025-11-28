import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Public Pages
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import ForgotPassword from "./pages/ForgotPage";
import VerifyOtp from "./pages/VerifyOtpPage";
import ResetPassword from "./pages/ResetPasswordPage";

// Admin Pages
import AdminDashboard from "./pages/AdminDashboard";
import AddPlacementPage from "./pages/AddPlacementPage";
import ViewPlacementsPage from "./pages/ViewPlacementsPage";
import EditPlacementPage from "./pages/EditPlacementPage";
import AddStudentPage from "./pages/AddStudentPage";
import ViewStudentsPage from "./pages/ViewStudentsPage";
import EditStudentPage from "./pages/EditStudentPage";
import UpdateStatusPage from "./pages/UpdateStatusPage";

// Layout
import AdminLayout from "./layouts/AdminLayout";

function App() {
  // State to hold token after OTP verification
  const [resetToken, setResetToken] = useState("");

  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/verify-otp" element={<VerifyOtp />} />
        <Route path="/reset-password" element={<ResetPassword />} />

        {/* Admin Routes with Sidebar */}
        <Route element={<AdminLayout />}>
          <Route path="/admin-dashboard" element={<AdminDashboard />} />
          <Route path="/admin-dashboard/add-placement" element={<AddPlacementPage />} />
          <Route path="/admin-dashboard/view-placements" element={<ViewPlacementsPage />} />
          <Route path="/admin-dashboard/edit-placement/:id" element={<EditPlacementPage />} />
          <Route path="/admin-dashboard/add-student" element={<AddStudentPage />} />
          <Route path="/admin-dashboard/view-students" element={<ViewStudentsPage />} />
          <Route path="/admin-dashboard/edit-student/:id" element={<EditStudentPage />} />
          <Route path="/admin-dashboard/update-status/:id" element={<UpdateStatusPage />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
