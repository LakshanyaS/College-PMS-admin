import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Pencil, Trash2 } from "lucide-react"; 

const ViewPlacementsPage = () => {
  const [placements, setPlacements] = useState([]);
  const navigate = useNavigate();

  const fetchPlacements = () => {
    const token = localStorage.getItem("token");
    axios
      .get("http://localhost:5000/placements", {
        headers: { Authorization: `Bearer ${token}` }
      })
      .then((res) => {
        setPlacements(res.data.placements);
      })
      .catch((err) => {
        console.error("Failed to fetch placements:", err);
      });
  };

  useEffect(() => {
    fetchPlacements();
  }, []);

  const handleDelete = async (id) => {
    const token = localStorage.getItem("token");
    if (window.confirm("Are you sure you want to delete this placement?")) {
      try {
        await axios.delete(`http://localhost:5000/placements/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        fetchPlacements(); 
      } catch (err) {
        console.error("Failed to delete placement:", err.response?.data || err.message);
        alert("Delete failed.");
      }
    }
  };

  return (
    <div className="p-4">
      <h2 className="text-2xl font-semibold mb-4">All Placements</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {placements.map((placement) => (
          <div key={placement.id} className="border rounded-lg shadow p-4 relative bg-white">
            <div className="absolute top-2 right-2 flex gap-2">
              <button onClick={() => navigate(`/admin-dashboard/edit-placement/${placement.id}`)}>
                <Pencil className="text-blue-600 hover:text-blue-800" />
              </button>
              <button onClick={() => handleDelete(placement.id)}>
                <Trash2 className="text-red-600 hover:text-red-800" />
              </button>
            </div>
            <h3 className="text-lg font-bold">{placement.title}</h3>
            <p className="text-gray-700">{placement.company}</p>
            <p className="text-sm text-gray-500">{placement.location}</p>
            <p className="text-sm text-gray-500">Package: {placement.package}</p>
            <p className="text-sm text-gray-500">Deadline: {placement.deadline}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ViewPlacementsPage;
