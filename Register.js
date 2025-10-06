import React, { useState } from "react";
import { auth, createUserWithEmailAndPassword } from "../../firebase";
import "../../styles/admin.css";

export default function Register({ onRegisterSuccess }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      onRegisterSuccess();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="admin-auth-container">
      <div className="auth-card">
        <h2>Admin Sign Up</h2>
        <form onSubmit={handleRegister}>
          <input type="email" placeholder="Admin Email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <input type="password" placeholder="Admin Password" value={password} onChange={(e) => setPassword(e.target.value)} />
          <button type="submit">Register</button>
        </form>
        {error && <p className="error">{error}</p>}
      </div>
    </div>
  );
}
