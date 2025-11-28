import React, { useEffect, useState } from "react";
import axios from "axios";

const AdminDashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("http://localhost:5000/admin/dashboard", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setData(res.data);
      } catch (err) {
        console.error("Error fetching dashboard data", err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) return <div className="text-center mt-10">Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Admin Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card title="Total Students" value={data.totalStudents} />
        <Card title="Placed Students" value={data.placedStudents} />
        <Card title="Placement %" value={`${data.placementPercentage}%`} />
        <Card title="Ongoing Drives" value={data.ongoingDrives} />
        <Card title="Total Companies" value={data.totalCompanies} />
      </div>
    </div>
  );
};

const Card = ({ title, value }) => (
  <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
    <h2 className="text-xl font-semibold text-gray-700">{title}</h2>
    <p className="text-3xl font-bold text-blue-600 mt-2">{value}</p>
  </div>
);

export default AdminDashboard;
