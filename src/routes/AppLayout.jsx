// src/routes/AppLayout.jsx
import { NavLink, Outlet } from "react-router-dom";
import "../App.css";

export default function AppLayout() {
  return (
    <div>
      <nav className="nav">
        <NavLink to="/" end className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Inicio</NavLink>
        <NavLink to="/crear" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Crear sala</NavLink>
        <NavLink to="/sala/123" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Ingresar</NavLink>
      </nav>
      <main><Outlet /></main>
    </div>
  );
}
