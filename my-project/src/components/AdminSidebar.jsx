import React, { useState } from "react";
import {
  FaPlus,
  FaList,
  FaCalendarAlt,
  FaUserPlus,
  FaUsers,
  FaSyncAlt,
  FaHome,
  FaSignOutAlt,
  FaBars
} from "react-icons/fa";
import { Link } from "react-router-dom";

const AdminSidebar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  const navItems = [
  {icon: <FaHome />,label: "Home" ,path: "/admin-dashboard/"},
  { icon: <FaPlus />, label: "Add Placement", path: "/admin-dashboard/add-placement" },
  { icon: <FaList />, label: "View Placements", path: "/admin-dashboard/view-placements" },
  { icon: <FaUserPlus />, label: "Add Student", path: "/admin-dashboard/add-student" },
  { icon: <FaUsers />, label: "View Students", path: "/admin-dashboard/view-students" },
];


  return (
    <>
      {/* Mobile Menu Button */}
      <div className="md:hidden p-4 bg-blue-600 text-white flex justify-between items-center">
        <h2 className="text-xl font-bold">Admin Menu</h2>
        <button onClick={toggleMenu}>
          <FaBars size={24} />
        </button>
      </div>

      {/* Sidebar for Desktop */}
      <div className="hidden md:block w-64 bg-blue-700 text-white min-h-screen p-4 fixed">
        <h2 className="text-2xl font-bold mb-6">Admin Menu</h2>
        <ul className="space-y-4">
          {navItems.map((item, index) => (
            <li key={index}>
              <Link
                to={item.path}
                className="flex items-center gap-3 hover:bg-blue-600 p-2 rounded"
              >
                {item.icon}
                <span>{item.label}</span>
              </Link>
            </li>
          ))}
          <li>
            <Link to="/login" className="flex items-center gap-3 hover:bg-red-600 p-2 rounded">
              <FaSignOutAlt />
              <span>Logout</span>
            </Link>
          </li>
        </ul>
      </div>

      {/* Sidebar Menu Drawer for Mobile */}
      {menuOpen && (
        <div className="md:hidden bg-blue-700 text-white p-4 absolute z-50 w-full h-screen">
          <ul className="space-y-4 mt-4">
            {navItems.map((item, index) => (
              <li key={index}>
                <Link
                  to={item.path}
                  className="flex items-center gap-3 hover:bg-blue-600 p-2 rounded"
                  onClick={() => setMenuOpen(false)}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </Link>
              </li>
            ))}
            <li>
              <Link
                to="/login"
                className="flex items-center gap-3 hover:bg-red-600 p-2 rounded"
                onClick={() => setMenuOpen(false)}
              >
                <FaSignOutAlt />
                <span>Logout</span>
              </Link>
            </li>
          </ul>
        </div>
      )}
    </>
  );
};

export default AdminSidebar;
