import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// ✅ Corrected imports
import Contact from "./components/admin/contact";
import Login from "./components/admin/Login";
import Register from "./components/admin/Register";
import AdminDashboard from "./components/admin/AdminDashboard";

function App() {
  const [isAdmin, setIsAdmin] = useState(false);

  return (
    <Router>
      <Routes>
        {/* Default route = Login page */}
        <Route
          path="/"
          element={<Login onLoginSuccess={() => setIsAdmin(true)} />}
        />

        <Route
          path="/register"
          element={<Register onRegisterSuccess={() => alert("Admin registered!")} />}
        />

        <Route
          path="/dashboard"
          element={
            isAdmin ? (
              <AdminDashboard onLogout={() => setIsAdmin(false)} />
            ) : (
              <Login onLoginSuccess={() => setIsAdmin(true)} />
            )
          }
        />

        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
  );
}

export default App;
