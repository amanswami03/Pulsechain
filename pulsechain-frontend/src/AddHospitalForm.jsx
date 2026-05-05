import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AddHospitalForm() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    address: "",
    latitude: "",
    longitude: "",
    capacity: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");
    if (!token) {
      alert("You must be logged in as ADMIN to add a hospital.");
      return;
    }

    try {
      const res = await fetch("http://localhost:8080/hospitals", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`, // ✅ auth header
        },
        body: JSON.stringify({
          name: form.name,
          address: form.address,
          latitude: form.latitude ? parseFloat(form.latitude) : null,
          longitude: form.longitude ? parseFloat(form.longitude) : null,
          capacity: form.capacity ? parseInt(form.capacity, 10) : null,
        }),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || "Failed to add hospital");
      }

      alert("✅ Hospital added!");
      navigate("/"); // redirect to hospital list

    } catch (err) {
      console.error("Add hospital failed:", err);
      alert("❌ Error: " + err.message);
    }
  };

  return (
    <form className="mt-6 space-y-3" onSubmit={handleSubmit}>
      <input
        name="name"
        placeholder="Hospital Name"
        value={form.name}
        onChange={handleChange}
        className="border p-2 w-full"
        required
      />
      <input
        name="address"
        placeholder="Address"
        value={form.address}
        onChange={handleChange}
        className="border p-2 w-full"
        required
      />
      <input
        type="number"
        step="any"
        name="latitude"
        placeholder="Latitude"
        value={form.latitude}
        onChange={handleChange}
        className="border p-2 w-full"
      />
      <input
        type="number"
        step="any"
        name="longitude"
        placeholder="Longitude"
        value={form.longitude}
        onChange={handleChange}
        className="border p-2 w-full"
      />
      <input
        type="number"
        name="capacity"
        placeholder="Capacity"
        value={form.capacity}
        onChange={handleChange}
        className="border p-2 w-full"
      />
      <button
        type="submit"
        className="bg-green-500 text-white px-4 py-2 rounded"
      >
        Add Hospital
      </button>
    </form>
  );
}
