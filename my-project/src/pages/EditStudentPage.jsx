import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

const EditStudentPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [student, setStudent] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    course: "",
    year: "",
    resume_link: "",
  });

  useEffect(() => {
    const token = localStorage.getItem("token");

    axios
      .get("http://localhost:5000/students", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        const found = res.data.students.find((s) => s.id === +id);
        if (found) {
          setStudent(found);
        } else {
          alert("Student not found");
        }
      })
      .catch((err) => {
        console.error("Failed to fetch student:", err);
        alert("Failed to fetch student details");
      });
  }, [id]);

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");

    try {
      await axios.put(`http://localhost:5000/students/${id}`, student, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });
      navigate("/admin-dashboard/view-students");
    } catch (err) {
      console.error("Update failed:", err.response?.data || err.message);
      alert("Failed to update student");
    }
  };

  return (
    <div className="p-4 max-w-xl mx-auto">
      <h2 className="text-xl font-semibold mb-4">Edit Student</h2>
      <form onSubmit={handleSubmit} className="grid gap-4">
        {["name", "email", "phone", "address", "course", "year", "resume_link"].map((field) => (
          <div key={field}>
            <label className="block font-medium capitalize">{field.replace("_", " ")}</label>
            <input
              type="text"
              name={field}
              value={student[field] || ""}
              onChange={handleChange}
              className="w-full border p-2 rounded"
              required={["name", "email"].includes(field)}
            />
          </div>
        ))}
        <button
          type="submit"
          className="bg-green-600 text-white py-2 px-4 rounded hover:bg-green-700"
        >
          Save Changes
        </button>
      </form>
    </div>
  );
};

export default EditStudentPage;
