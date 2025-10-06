import React, { useState } from "react";
import { db, collection, addDoc } from "../firebase";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      await addDoc(collection(db, "customer_demands"), {
        name,
        email,
        message,
        date: new Date().toISOString()
      });
      setStatus("✅ Message sent successfully!");
      setName("");
      setEmail("");
      setMessage("");
    } catch (error) {
      console.error("Error adding document: ", error);
      setStatus("❌ Error sending message.");
    }
  }

  return (
    <main className="max-w-3xl mx-auto p-4">
      <h1 className="text-2xl font-bold">Contact Us</h1>
      <form onSubmit={handleSubmit} className="grid gap-3 mt-4">
        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="p-2 border rounded"
        />
        <input
          type="email"
          placeholder="Your Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="p-2 border rounded"
        />
        <textarea
          placeholder="What do you want or suggest?"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows="5"
          className="p-2 border rounded"
          required
        />
        <button type="submit" className="px-4 py-2 rounded bg-slate-100">
          Send
        </button>
        {status && <p className="text-sm mt-2">{status}</p>}
      </form>
    </main>
  );
}
