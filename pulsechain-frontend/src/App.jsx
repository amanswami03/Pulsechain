import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./assist/login";
import AdminDashboard from "./pages/AdminDashboard";
import UserDashboard from "./pages/UserDashboard";
import './App.css';

function App() {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="/admin"
          element={token && role === "ADMIN" ? <AdminDashboard /> : <Navigate to="/login" />}
        />
        <Route
          path="/user"
          element={token && role === "USER" ? <UserDashboard /> : <Navigate to="/login" />}
        />
        {/* Default redirect based on role */}
        <Route
          path="/"
          element={
            token ? (
              role === "ADMIN" ? <Navigate to="/admin" /> : <Navigate to="/user" />
            ) : (
              <Navigate to="/login" />
            )
          }
        />
        {/* Catch-all */}
        <Route
          path="*"
          element={
            <Navigate to={token ? (role === "ADMIN" ? "/admin" : "/user") : "/login"} />
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
