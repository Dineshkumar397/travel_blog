import React, { useEffect, useState } from "react";
import { db, getDocs, collection, deleteDoc, doc, auth, signOut } from "../../firebase";
import "../../styles/admin.css";

export default function AdminDashboard({ onLogout }) {
  const [demands, setDemands] = useState([]);

  useEffect(() => {
    async function loadData() {
      const querySnapshot = await getDocs(collection(db, "customer_demands"));
      const data = querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setDemands(data);
    }
    loadData();
  }, []);

  async function handleDelete(id) {
    await deleteDoc(doc(db, "customer_demands", id));
    setDemands(demands.filter((d) => d.id !== id));
  }

  async function handleLogout() {
    await signOut(auth);
    onLogout();
  }

  return (
    <div className="admin-dashboard">
      <div className="admin-header">
        <h2>Customer Demands Dashboard</h2>
        <button onClick={handleLogout} className="logout-btn">Logout</button>
      </div>
      <div className="demand-list">
        {demands.length === 0 ? (
          <p>No customer messages yet.</p>
        ) : (
          demands.map((demand) => (
            <div key={demand.id} className="demand-card">
              <h3>{demand.name}</h3>
              <p><strong>Email:</strong> {demand.email}</p>
              <p><strong>Message:</strong> {demand.message}</p>
              <p><small>{new Date(demand.date).toLocaleString()}</small></p>
              <button onClick={() => handleDelete(demand.id)}>Delete</button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
