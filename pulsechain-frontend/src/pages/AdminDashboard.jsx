// src/pages/AdminDashboard.jsx
import HospitalList from "../HospitalList";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function AdminDashboard() {
  const navigate = useNavigate();

  function logout() {
    localStorage.clear();
    navigate("/login");
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 p-6 text-gray-100">
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="flex justify-between items-center bg-blue-900/30 border border-blue-700 p-4 rounded-xl shadow-lg"
      >
        <h1 className="text-3xl font-extrabold text-cyan-400 flex items-center gap-2">
          🛠 Admin Dashboard
        </h1>
        <button
          onClick={logout}
          className="bg-red-600 hover:bg-red-700 transition px-4 py-2 rounded-lg shadow"
        >
          Logout
        </button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3 }}
        className="mt-6 bg-blue-900/20 border border-blue-700 rounded-2xl p-6 shadow-lg"
      >
        <h2 className="text-2xl font-semibold text-cyan-300 mb-4">
          🏥 Manage Hospitals
        </h2>
        <HospitalList adminView={true} />
      </motion.div>
    </div>
  );
}
