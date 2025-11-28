import React from "react";
import { Outlet } from "react-router-dom";
import AdminSidebar from "../components/AdminSidebar";

const AdminLayout = () => {
  return (
    <>
      <AdminSidebar />
      <div className="ml-0 md:ml-64 p-4">
        <Outlet />
      </div>
    </>
  );
};

export default AdminLayout;
