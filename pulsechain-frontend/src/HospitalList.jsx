import { useEffect, useState } from "react";
import MapView from "./MapView";
import { haversine } from "./utils";
import BloodStockModal from "./BloodStockModal";
import { Droplet, MapPin, Trash, Edit } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function HospitalList({ adminView }) {
  const [hospitals, setHospitals] = useState([]);
  const [search, setSearch] = useState("");
  const [nearest, setNearest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const token = localStorage.getItem("token");
  const [showBloodModal, setShowBloodModal] = useState(false);
  const [bloodStocks, setBloodStocks] = useState([]);

  useEffect(() => {
    setLoading(true);
    fetch("http://localhost:8080/hospitals", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setHospitals(data);
        } else {
          setError(data.error || "Invalid response from server");
          setHospitals([]);
        }
      })
      .catch(() => {
        setError("Could not fetch hospitals");
        setHospitals([]);
      })
      .finally(() => setLoading(false));
  }, [token]);

  const handleDelete = async (id) => {
    if (!confirm("Delete this hospital?")) return;
    const res = await fetch(`http://localhost:8080/hospitals/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) setHospitals(hospitals.filter((h) => h.id !== id));
  };

  const handleUpdate = async (id) => {
    const newCap = prompt("Enter new capacity:");
    if (!newCap) return;
    await fetch(`http://localhost:8080/hospitals/${id}/capacity`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ capacity: parseInt(newCap) }),
    });
    setHospitals(
      hospitals.map((h) =>
        h.id === id ? { ...h, capacity: parseInt(newCap) } : h
      )
    );
  };

  const findNearest = () => {
    navigator.geolocation.getCurrentPosition((pos) => {
      const { latitude, longitude } = pos.coords;
      let closest = null,
        minDist = Infinity;
      hospitals.forEach((h) => {
        if (h.latitude && h.longitude) {
          const dist = haversine(latitude, longitude, h.latitude, h.longitude);
          if (dist < minDist) {
            minDist = dist;
            closest = h;
          }
        }
      });
      setNearest(closest);
      if (closest) alert(`Nearest: ${closest.name} (${minDist.toFixed(1)} km)`);
    });
  };

  const viewBloodStock = async (id) => {
    const res = await fetch(`http://localhost:8080/hospitals/${id}/blood`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    if (res.ok && Array.isArray(data)) {
      setBloodStocks(data);
      setShowBloodModal(true);
    } else {
      alert(data.error || "Could not fetch blood stock");
    }
  };

  const filtered = hospitals.filter(
    (h) =>
      h.name.toLowerCase().includes(search.toLowerCase()) ||
      h.address.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <p className="p-4 text-white">Loading hospitals...</p>;
  if (error) return <p className="p-4 text-red-400">Error: {error}</p>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-5xl mx-auto bg-white/10 backdrop-blur-md rounded-2xl shadow-xl p-6 space-y-6"
      >
        {/* Search */}
        <motion.input
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2 }}
          type="text"
          placeholder="🔍 Search hospital..."
          className="border border-white/20 bg-white/20 text-white placeholder-gray-200 p-3 w-full rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {!adminView && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.9 }}
            onClick={findNearest}
            className="flex items-center gap-2 bg-green-600 hover:bg-green-700 transition text-white px-4 py-2 rounded-lg shadow"
          >
            <MapPin size={18} /> Find Nearest Hospital
          </motion.button>
        )}

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-white border-collapse">
            <thead className="bg-white/20">
              <tr>
                <th className="p-3 text-left">🏥 Name</th>
                <th className="p-3 text-left">📍 Address</th>
                <th className="p-3 text-left">📊 Capacity</th>
                <th className="p-3 text-left">🚨 Emergency</th>
                <th className="p-3 text-left">🩸 Blood Stock</th>
                {adminView && <th className="p-3 text-left">⚙️ Actions</th>}
              </tr>
            </thead>
            <AnimatePresence>
              <tbody>
                {filtered.map((h) => (
                  <motion.tr
                    key={h.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="border-b border-white/10 hover:bg-white/10 transition"
                  >
                    <td className="p-3">{h.name}</td>
                    <td className="p-3">{h.address}</td>
                    <td
                      className={`p-3 ${
                        h.capacity < 5 ? "text-red-300 font-bold" : ""
                      }`}
                    >
                      {h.capacity}
                    </td>
                    <td className="p-3">
                      {h.emergency_services
                        ? `Yes (${h.emergency_hours})`
                        : "No"}
                    </td>
                    <td className="p-3">
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="flex items-center gap-1 bg-purple-600 hover:bg-purple-700 px-3 py-1 rounded-lg text-sm shadow"
                        onClick={() => viewBloodStock(h.id)}
                      >
                        <Droplet size={16} /> View
                      </motion.button>
                    </td>
                    {adminView && (
                      <td className="p-3 space-x-2">
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => handleUpdate(h.id)}
                          className="inline-flex items-center gap-1 bg-blue-500 hover:bg-blue-600 px-3 py-1 rounded-lg text-sm shadow"
                        >
                          <Edit size={16} /> Update
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => handleDelete(h.id)}
                          className="inline-flex items-center gap-1 bg-red-500 hover:bg-red-600 px-3 py-1 rounded-lg text-sm shadow"
                        >
                          <Trash size={16} /> Delete
                        </motion.button>
                      </td>
                    )}
                  </motion.tr>
                ))}
              </tbody>
            </AnimatePresence>
          </table>
        </div>

        {/* Map */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="rounded-xl overflow-hidden border border-white/20"
        >
          <MapView hospitals={filtered} />
        </motion.div>

        {nearest && (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="bg-yellow-200 text-black p-3 rounded-lg shadow font-semibold"
          >
            🎯 Nearest Hospital: <strong>{nearest.name}</strong> –{" "}
            {nearest.address}
          </motion.div>
        )}
      </motion.div>

      {/* Blood Modal */}
      <BloodStockModal
        isOpen={showBloodModal}
        onClose={() => setShowBloodModal(false)}
        stocks={bloodStocks}
      />
    </div>
  );
}
