// src/assist/api.js

const API_URL = "http://localhost:8080";

// Update hospital capacity
export async function updateCapacity(id, newCap) {
  const res = await fetch(`${API_URL}/hospitals/${id}/capacity`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ capacity: parseInt(newCap) }),
  });
  return res.json();
}

// Fetch hospitals
export async function fetchHospitals() {
  const res = await fetch(`${API_URL}/hospitals`);
  return res.json();
}

// Add new hospital
export async function addHospital(hospital) {
  const res = await fetch(`${API_URL}/hospitals`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(hospital),
  });
  return res.json();
}

export async function deleteHospital(id) {
  return fetch(`http://localhost:8080/hospitals/${id}`, {
    method: "DELETE",
  }).then((res) => res.json());
}

