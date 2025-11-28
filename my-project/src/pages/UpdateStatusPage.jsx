import React, { useState, useEffect } from 'react';
import axios from '../api/axios';
import { useParams, useNavigate } from 'react-router-dom';

export default function UpdateStatusPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [status, setStatus] = useState('');
  const [student, setStudent] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    axios
      .get("/students", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        const found = res.data.students.find((s) => s.id === +id);
        if (found) {
          setStudent(found);
          setStatus(found.status || "");
        } else {
          alert("Student not found");
        }
      })
      .catch((err) => {
        console.error("Failed to fetch student:", err.response?.data || err.message);
        alert("Error fetching student data");
      });
  }, [id]);

  const submit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");

    try {
      await axios.put(
        `/students/${id}/status`,
        { status },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );
      navigate("/admin-dashboard/view-students");
    } catch (err) {
      console.error("Status update failed:", err.response?.data || err.message);
      alert("Failed to update status.");
    }
  };

  return (
    <div className="p-4">
      <h2 className="text-xl mb-4">Update Status for {student?.name}</h2>
      <form onSubmit={submit}>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="">Select Status</option>
          <option value="Placed">Placed</option>
          <option value="Ongoing">Ongoing</option>
          <option value="Not Placed">Not Placed</option>
        </select>
        <button className="bg-blue-600 text-white px-4 py-2 ml-2 rounded" type="submit">
          Submit
        </button>
      </form>
    </div>
  );
}
