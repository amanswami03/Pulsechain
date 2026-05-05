import HospitalList from "../HospitalList";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function UserDashboard() {
  const navigate = useNavigate();

  function logout() {
    localStorage.clear();
    navigate("/login");
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 via-purple-600 to-pink-500 text-white">
      <div className="flex justify-between items-center p-6 bg-black/20 backdrop-blur-md shadow-lg">
        <h1 className="text-3xl font-extrabold flex items-center gap-2">
          🙋‍♂️ User Dashboard
        </h1>
        <button
          onClick={logout}
          className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg shadow transition transform hover:scale-105"
        >
          Logout
        </button>
      </div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="p-6"
      >
        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 shadow-xl border border-white/20">
          <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
            🏥 Available Hospitals
          </h2>
          <HospitalList adminView={false} />
        </div>
      </motion.div>
    </div>
  );
}