"use client";
import { useState, useEffect } from "react";
import { supabase } from "../lip/supabaseclient";

export default function Dashboard() {
  const [restaurant, setRestaurant] = useState<any>(null);
  const [orders, setOrders] = useState<any[]>([]);
  const [menuCount, setMenuCount] = useState(0);

  useEffect(() => {
    const saved = localStorage.getItem("restaurant");
    if (saved) {
      const r = JSON.parse(saved);
      setRestaurant(r);
      loadData(r.id);
    } else {
      window.location.href = "/login";
    }
  }, []);

  const loadData = async (restId: string) => {
    const { data: ord } = await supabase.from("orders").select("*").eq("restaurant_id", restId);
    if (ord) setOrders(ord);
    const { data: menu } = await supabase.from("menu_items").select("*").eq("restaurant_id", restId);
    if (menu) setMenuCount(menu.length);
  };

  if (!restaurant) return <p style={{ padding: 20 }}>Loading...</p>;

  return (
    <div style={{ padding: 20, maxWidth: 800, margin: "auto", fontFamily: "sans-serif" }}>
      <h1>{restaurant.name} - Dashboard</h1>
      <p>Phone: {restaurant.phone} - Tables: {restaurant.table_limit}</p>
      <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
        <div style={{ border: "1px solid #ddd", padding: 20, flex: 1 }}>
          <h2>{orders.length}</h2><p>Total Orders</p>
        </div>
        <div style={{ border: "1px solid #ddd", padding: 20, flex: 1 }}>
          <h2>{menuCount}</h2><p>Total Dishes</p>
        </div>
        <div style={{ border: "1px solid #ddd", padding: 20, flex: 1 }}>
          <h2>{restaurant.table_limit}</h2><p>Tables</p>
        </div>
      </div>
      <div style={{ marginTop: 20, display: "flex", gap: 10, flexWrap: "wrap" }}>
        <button onClick={() => window.location.href = "/menu"} style={{ padding: "12px 20px", background: "black", color: "white" }}>Menu Banao</button>
        <button onClick={() => window.location.href = "/orders"} style={{ padding: "12px 20px", background: "green", color: "white" }}>Orders Dekho ({orders.length})</button>
        <button onClick={() => window.location.href = "/qr"} style={{ padding: "12px 20px", background: "orange", color: "white" }}>QR Code</button>
        <button onClick={() => { localStorage.removeItem("restaurant"); window.location.href = "/login"; }} style={{ padding: "12px 20px" }}>Logout</button>
      </div>
    </div>
  );
}