"use client";
import { useState, useEffect } from "react";

export default function QRPage() {
  const [restaurant, setRestaurant] = useState<any>(null);
  const [link, setLink] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("restaurant");
    if (saved) {
      const r = JSON.parse(saved);
      setRestaurant(r);
      setLink(window.location.origin + "/m/" + r.login_id);
    } else {
      window.location.href = "/login";
    }
  }, []);

  if (!restaurant) return <p style={{ padding: 20 }}>Loading...</p>;

  const qrUrl = "https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=" + encodeURIComponent(link);

  return (
    <div style={{ padding: 20, maxWidth: 500, margin: "auto", fontFamily: "sans-serif", textAlign: "center" }}>
      <h1>{restaurant.name} - QR Code</h1>
      <p>Is QR ko print kar ke har Table par laga do. Gahak scan karega, Menu khulega, khud Order karega.</p>
      <div style={{ border: "2px solid black", padding: 20, marginTop: 20 }}>
        <img src={qrUrl} alt="QR Code" style={{ width: 300, height: 300 }} />
        <h2>SCAN KARO - MENU DEKHO</h2>
        <p>{restaurant.name}</p>
      </div>
      <p style={{ wordBreak: "break-all" }}>{link}</p>
      <button onClick={() => window.print()} style={{ padding: "12px 20px", background: "black", color: "white", marginRight: 10 }}>Print Karo</button>
      <button onClick={() => { navigator.clipboard.writeText(link); alert("Link copy ho gaya!"); }} style={{ padding: "12px 20px" }}>Link Copy Karo</button>
      <br /><br />
      <button onClick={() => window.location.href = "/dashboard"}>Dashboard Wapas</button>
    </div>
  );
}