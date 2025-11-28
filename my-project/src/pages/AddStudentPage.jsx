import React, { useState } from "react";
import axios from "axios";

const AddStudentPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    course: "",
    year: "",
    resume_link: ""
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token"); // assuming token is stored here

    try {
      const res = await axios.post("http://localhost:5000/students", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json"
        }
      });

      setMessage(res.data.message);
      setFormData({
        name: "",
        email: "",
        phone: "",
        address: "",
        course: "",
        year: "",
        resume_link: ""
      });
    } catch (error) {
      const errMsg = error.response?.data?.error || "Something went wrong";
      setMessage(`Error: ${errMsg}`);
    }
  };

  return (
    <div className="container mx-auto p-4 max-w-xl">
      <h2 className="text-2xl font-bold mb-4">Add Student</h2>
      {message && <p className="mb-3 text-red-500">{message}</p>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Name" required className="w-full p-2 border rounded" />
        <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Email" required className="w-full p-2 border rounded" />
        <input type="text" name="phone" value={formData.phone} onChange={handleChange} placeholder="Phone" className="w-full p-2 border rounded" />
        <input type="text" name="address" value={formData.address} onChange={handleChange} placeholder="Address" className="w-full p-2 border rounded" />
        <input type="text" name="course" value={formData.course} onChange={handleChange} placeholder="Course" className="w-full p-2 border rounded" />
        <input type="text" name="year" value={formData.year} onChange={handleChange} placeholder="Year" className="w-full p-2 border rounded" />
        <input type="text" name="resume_link" value={formData.resume_link} onChange={handleChange} placeholder="Resume Link" className="w-full p-2 border rounded" />
        <button type="submit" className="bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700">Add Student</button>
      </form>
    </div>
  );
};

export default AddStudentPage;
