import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

const EditPlacementPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [placement, setPlacement] = useState({
    title: "",
    date: "",
    company: "",
    location: "",
    package: "",
    eligibility: "",
    deadline: "",
    description: "",
  });

  // Fetch placement data
  useEffect(() => {
    const token = localStorage.getItem("token");

    axios
      .get("http://localhost:5000/placements", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        const found = res.data.placements.find((p) => p.id === +id);
        if (found) {
          // Convert date and deadline to yyyy-mm-dd
          if (found.date) {
            found.date = new Date(found.date).toISOString().split("T")[0];
          }
          if (found.deadline) {
            found.deadline = new Date(found.deadline).toISOString().split("T")[0];
          }
          setPlacement(found);
        } else {
          alert("Placement not found");
        }
      })
      .catch((err) => {
        console.error("Error fetching placement:", err);
        alert("Failed to fetch placement");
      });
  }, [id]);

  const handleChange = (e) => {
    setPlacement({ ...placement, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");

    try {
      await axios.put(
        `http://localhost:5000/placements/${id}`,
        placement,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );
      navigate("/admin-dashboard/view-placements");
    } catch (err) {
      console.error("Update failed:", err.response?.data || err.message);
      alert("Failed to update placement");
    }
  };

  return (
    <div className="p-4 max-w-xl mx-auto">
      <h2 className="text-xl font-semibold mb-4">Edit Placement</h2>
      <form onSubmit={handleSubmit} className="grid gap-4">
        {["title", "company", "location", "package", "eligibility", "deadline", "date", "description"].map((field) => (
          <div key={field}>
            <label className="block font-medium capitalize">{field}</label>
            <input
              type={["date", "deadline"].includes(field) ? "date" : "text"}
              name={field}
              value={placement[field]}
              onChange={handleChange}
              className="w-full border p-2 rounded"
              required={field !== "description"}
            />
          </div>
        ))}
        <button
          type="submit"
          className="bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700"
        >
          Save Changes
        </button>
      </form>
    </div>
  );
};

export default EditPlacementPage;
