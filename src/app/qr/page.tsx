"use client";
import { useState, useEffect } from "react";

export default function QRPage() {
  const [restaurant, setRestaurant] = useState<any>(null);
  const [table, setTable] = useState("1");

  useEffect(() => {
    const saved = localStorage.getItem("restaurant");
    if (saved) {
      const r = JSON.parse(saved);
      setRestaurant(r);
    } else {
      window.location.href = "/login";
    }
  }, []);

  if (!restaurant) return <p style={{ padding: 20 }}>Loading...</p>;

  const link = window.location.origin + "/m/" + restaurant.login_id + "?table=" + table;
  const qrUrl = "https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=" + encodeURIComponent(link);

  return (
    <div style={{ padding: 20, maxWidth: 500, margin: "auto", fontFamily: "sans-serif", textAlign: "center" }}>
      <h1>{restaurant.name} - QR Code</h1>
      <p>Print this QR and place it on the table. Customer will scan it, menu will open, and order will come with table number.</p>

      <div style={{ margin: "20px 0" }}>
        <label style={{ fontWeight: "bold", marginRight: 10 }}>Select Table:</label>
        <select value={table} onChange={(e) => setTable(e.target.value)} style={{ padding: "10px 15px", fontSize: 18 }}>
          {[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20].map((n) => (
            <option key={n} value={n}>Table {n}</option>
          ))}
        </select>
      </div>

      <div style={{ border: "2px solid black", padding: 20, marginTop: 20 }}>
        <h1 style={{ fontSize: 48, margin: 0 }}>TABLE {table}</h1>
        <h2>{restaurant.name}</h2>
        <img src={qrUrl} alt="QR Code" style={{ width: 300, height: 300 }} />
        <h2>SCAN TO VIEW MENU</h2>
        <p>{restaurant.name}</p>
      </div>

      <p style={{ wordBreak: "break-all" }}>{link}</p>
      <button onClick={() => window.print()} style={{ padding: "12px 20px", background: "black", color: "white", border: "none", margin: 5 }}>Print QR</button>
      <button onClick={() => { navigator.clipboard.writeText(link); alert("Link copied!"); }} style={{ padding: "12px 20px", background: "#16a34a", color: "white", border: "none", margin: 5 }}>Copy Link</button>
      <br /><br />
      <p>Table {table} - QR is ready. Change table from above to generate QR for another table.</p>
    </div>
  );
}