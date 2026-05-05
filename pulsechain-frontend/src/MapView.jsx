// src/MapView.jsx
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// hospital icon
const hospitalIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/684/684908.png",
  iconSize: [30, 30],
});

// user icon
const userIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/149/149071.png",
  iconSize: [30, 30],
});

export default function MapView({ hospitals }) {
  const defaultPosition = [28.6139, 77.2090]; // Delhi (default center)

  return (
    <div className="h-[500px] w-full mt-6">
      <MapContainer center={defaultPosition} zoom={5} style={{ height: "100%", width: "100%" }}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* hospital markers */}
        {hospitals.map(
          (h) =>
            h.latitude &&
            h.longitude && (
              <Marker key={h.id} position={[h.latitude, h.longitude]} icon={hospitalIcon}>
                <Popup>
                  <strong>{h.name}</strong>
                  <br />
                  {h.address}
                  <br />
                  Capacity: {h.capacity}
                </Popup>
              </Marker>
            )
        )}

        {/* user marker */}
        {navigator.geolocation &&
          navigator.geolocation.getCurrentPosition((pos) => {
            const { latitude, longitude } = pos.coords;
            return (
              <Marker position={[latitude, longitude]} icon={userIcon}>
                <Popup>You are here</Popup>
              </Marker>
            );
          })}
      </MapContainer>
    </div>
  );
}
