"use client";
import { useState } from "react";

export default function TablesPage() {
  const [tables, setTables] = useState([
    { name: "Table 1", seats: "4", status: "Free" },
    { name: "Table 2", seats: "2", status: "Occupied" },
    { name: "Table 3", seats: "6", status: "Free" },
  ]);
  const [name, setName] = useState("");
  const [seats, setSeats] = useState("4");

  const addTable = () => {
    if (!name) return alert("Table ka naam likho!");
    setTables([...tables, { name, seats, status: "Free" }]);
    setName("");
    alert("Table add ho gaya!");
  };

  const inputStyle: any = { padding: 10, border: "1px solid #ddd", borderRadius: 8, width: "100%", marginBottom: 10 };

  return (
    <div style={{ padding: 20, maxWidth: 1000, margin: "0 auto" }}>
      <h1>Tables + QR Code</h1>
      <p>Har table ka QR print karke table pe laga do. Customer scan karega to usi table ka order aayega.</p>

      <div style={{ padding: 20, border: "1px solid #ddd", borderRadius: 12, background: "#f9f9f9" }}>
        <h3>➕ Nayi Table Add Karo</h3>
        <input style={inputStyle} placeholder="Table ka naam - Table 4" value={name} onChange={(e) => setName(e.target.value)} />
        <input style={inputStyle} placeholder="Seats - 4" value={seats} onChange={(e) => setSeats(e.target.value)} />
        <button onClick={addTable} style={{ padding: "10px 20px", background: "black", color: "white", border: "none", borderRadius: 8, cursor: "pointer" }}>Add Table</button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 16, marginTop: 20 }}>
        {tables.map((t, i) => {
          const qrLink = `https://localhost:3000/menu?table=${encodeURIComponent(t.name)}`;
          const qrImg = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(qrLink)}`;
          return (
            <div key={i} style={{ border: "1px solid #ddd", borderRadius: 12, padding: 16, textAlign: "center" }}>
              <h3>{t.name}</h3>
              <p>Seats: {t.seats} | {t.status}</p>
              <img src={qrImg} style={{ width: 160, height: 160 }} />
              <p style={{ fontSize: 12, color: "#666", wordBreak: "break-all" }}>{qrLink}</p>
              <button onClick={() => window.print()} style={{ padding: "8px 16px", background: "green", color: "white", border: "none", borderRadius: 6, cursor: "pointer" }}>Print QR 🖨️</button>
            </div>
          );
        })}
      </div>

      <a href="/" style={{ display: "inline-block", marginTop: 24 }}>← Back to Home</a>
    </div>
  );
}
