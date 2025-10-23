// src/main.jsx
import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider, redirect } from "react-router-dom";

import AppLayout from "./routes/AppLayout.jsx";
import Home from "./routes/Home.jsx";
import Sala from "./routes/Sala.jsx";
import CrearSala from "./routes/CrearSala.jsx";
import Login from "./routes/Login.jsx";
import NotFound from "./routes/NotFound.jsx";

async function requireAuth() {
  const token = localStorage.getItem("token");
  if (!token) throw redirect("/login");
  return null;
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "sala/:id", element: <Sala /> },
      { path: "crear", element: <CrearSala />, loader: requireAuth },
      { path: "login", element: <Login /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <RouterProvider router={router} />
);
