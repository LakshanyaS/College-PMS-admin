import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const ViewStudentsPage = () => {
  const [students, setStudents] = useState([]);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const fetchStudents = async () => {
    const token = localStorage.getItem("token");

    try {
      const res = await axios.get("http://localhost:5000/students", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setStudents(res.data.students);
    } catch (err) {
      setMessage("Failed to fetch students");
    }
  };

  const deleteStudent = async (id) => {
    const token = localStorage.getItem("token");
    const confirm = window.confirm("Are you sure you want to delete this student?");
    if (!confirm) return;

    try {
      await axios.delete(`http://localhost:5000/students/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMessage("Student deleted successfully");
      fetchStudents(); // Refresh list
    } catch (err) {
      setMessage("Failed to delete student");
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">View Students</h2>
      {message && <p className="text-red-500 mb-2">{message}</p>}

      <table className="min-w-full table-auto border">
        <thead className="bg-gray-100">
          <tr>
            <th className="border p-2">Name</th>
            <th className="border p-2">Email</th>
            <th className="border p-2">Phone</th>
            <th className="border p-2">Course</th>
            <th className="border p-2">Year</th>
            <th className="border p-2">Status</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.length === 0 ? (
            <tr>
              <td colSpan="7" className="text-center p-4">No students found</td>
            </tr>
          ) : (
            students.map((student) => (
              <tr key={student.id}>
                <td className="border p-2">{student.name}</td>
                <td className="border p-2">{student.email}</td>
                <td className="border p-2">{student.phone}</td>
                <td className="border p-2">{student.course}</td>
                <td className="border p-2">{student.year}</td>
                <td className="border p-2">{student.status}</td>
                <td className="border p-2 space-x-2">
                  <button
                    className="bg-blue-600 text-white px-2 py-1 rounded"
                    onClick={() => navigate(`/admin-dashboard/edit-student/${student.id}`)}
                  >
                    Edit
                  </button>
                  <button
                    className="bg-green-600 text-white px-2 py-1 rounded"
                    onClick={() => navigate(`/admin-dashboard/update-status/${student.id}`)}
                  >
                    Update
                  </button>
                  <button
                    className="bg-red-600 text-white px-2 py-1 rounded"
                    onClick={() => deleteStudent(student.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ViewStudentsPage;
