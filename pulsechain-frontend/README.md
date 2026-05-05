# 🏥 PulseChain – Hospital Management & Emergency Locator

## 🚀 Problem Statement
During medical emergencies, people struggle to quickly find nearby hospitals with available capacity.  
Our system provides **hospital listing, real-time capacity management, and nearest hospital detection**.

---

## ✨ Features
- 🔑 User Authentication (Login/Register with JWT)
- 👨‍⚕️ Role Based Access (Admin can Add/Update/Delete hospitals)
- 🏥 Hospital List with Search & Filter
- 📍 Find Nearest Hospital (via Geolocation)
- 🗺️ Interactive Map (Leaflet + OpenStreetMap)
- 📊 Dashboard Summary (Total Hospitals, Critical Capacity Alerts)

---

## 🛠 Tech Stack
- **Frontend:** React + TailwindCSS + React Router
- **Backend:** Go (Gin) + JWT Auth
- **Database:** PostgreSQL
- **Map:** React-Leaflet (OpenStreetMap)

---

## ⚡ Setup Instructions
### Backend
```bash
cd pulsechain-backend
go run main.go
