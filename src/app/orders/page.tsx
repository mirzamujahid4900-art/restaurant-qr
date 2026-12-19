"use client";
import { useState, useEffect } from "react";
import { supabase } from "../lip/supabaseclient";

export default function Orders() {
  const [restaurant, setRestaurant] = useState<any>(null);
  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("restaurant");
    if (saved) {
      const r = JSON.parse(saved);
      setRestaurant(r);
      loadOrders(r.id);
    } else {
      window.location.href = "/login";
    }
  }, []);

  const loadOrders = async (restId: string) => {
    const { data } = await supabase.from("orders").select("*").eq("restaurant_id", restId);
    if (data) setOrders(data.reverse());
  };

  const markDone = async (id: number) => {
    await supabase.from("orders").update({ status: "done" }).eq("id", id);
    loadOrders(restaurant.id);
  };

  if (!restaurant) return <p style={{ padding: 20 }}>Loading...</p>;

  return (
    <div style={{ padding: 20, maxWidth: 700, margin: "auto", fontFamily: "sans-serif" }}>
      <h1>{restaurant.name} - Orders ({orders.length})</h1>
      <button onClick={() => loadOrders(restaurant.id)} style={{ padding: "10px 15px", marginBottom: 15 }}>Refresh Karo</button>
      <button onClick={() => window.location.href = "/dashboard"} style={{ padding: "10px 15px", marginLeft: 10 }}>Dashboard Wapas</button>
      {orders.length === 0 && <p>Abhi koi order nahi aaya.</p>}
      {orders.map((o) => {
        const list = typeof o.items === "string" ? JSON.parse(o.items) : o.items;
        return (
          <div key={o.id} style={{ border: "1px solid #ddd", padding: 15, marginBottom: 10 }}>
            <b>Order #{o.id} - Table: {o.table_no} - Rs. {o.total} - Status: {o.status}</b>
            {list && list.map((it: any, i: number) => (
              <p key={i}>{it.name} - Rs. {it.price}</p>
            ))}
            {o.status !== "done" && <button onClick={() => markDone(o.id)} style={{ padding: "8px 15px", background: "green", color: "white" }}>Done Karo</button>}
          </div>
        );
      })}
    </div>
  );
}