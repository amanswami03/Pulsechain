// src/HospitalCard.jsx
import { Droplet, MapPin, Activity, Trash, Edit } from "lucide-react";

export default function HospitalCard({ hospital, onViewBlood, onUpdate, onDelete, adminView }) {
  return (
    <div className="bg-white shadow rounded-2xl p-4 flex flex-col space-y-3 hover:shadow-lg transition">
      <h2 className="text-xl font-bold flex items-center gap-2">
        <Activity className="text-blue-600" /> {hospital.name}
      </h2>
      <p className="text-gray-600 flex items-center gap-1">
        <MapPin className="text-gray-400" size={16} /> {hospital.address}
      </p>

      <div className="flex justify-between items-center">
        <span
          className={`px-3 py-1 rounded-full text-sm font-semibold ${
            hospital.capacity < 5 ? "bg-red-100 text-red-700" : "bg-green-100 text-green-700"
          }`}
        >
          Capacity: {hospital.capacity}
        </span>
        <span>
          {hospital.emergency_services ? (
            <span className="text-sm text-red-600 font-medium">
              🚨 Emergency ({hospital.emergency_hours})
            </span>
          ) : (
            <span className="text-sm text-gray-500">No emergency</span>
          )}
        </span>
      </div>

      <div className="flex gap-2 mt-2">
        <button
          onClick={() => onViewBlood(hospital.id)}
          className="flex items-center gap-1 bg-purple-500 text-white px-3 py-1 rounded-full text-sm"
        >
          <Droplet size={16} /> Blood Stock
        </button>
        {adminView && (
          <>
            <button
              onClick={() => onUpdate(hospital.id)}
              className="flex items-center gap-1 bg-blue-500 text-white px-3 py-1 rounded-full text-sm"
            >
              <Edit size={16} /> Update
            </button>
            <button
              onClick={() => onDelete(hospital.id)}
              className="flex items-center gap-1 bg-red-500 text-white px-3 py-1 rounded-full text-sm"
            >
              <Trash size={16} /> Delete
            </button>
          </>
        )}
      </div>
    </div>
  );
}
