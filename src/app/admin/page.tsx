"use client";
import { useState, useEffect } from "react";
import { supabase } from "../lip/supabaseclient";

export default function SuperAdmin() {
  const [restaurants, setRestaurants] = useState<any[]>([]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [loginId, setLoginId] = useState("");
  const [password, setPassword] = useState("");
  const [tableLimit, setTableLimit] = useState(10);

  const loadRestaurants = async () => {
    const { data } = await supabase.from("restaurants").select("*");
    if (data) setRestaurants(data);
  };

  useEffect(() => { loadRestaurants(); }, []);

  const createRestaurant = async () => {
    if (!name || !phone || !loginId || !password) {
      alert("Bhai, saare fields bharo");
      return;
    }
    const { error } = await supabase.from("restaurants").insert([
      { name, phone, login_id: loginId, login_password: password, code: loginId, table_limit: tableLimit, is_active: true }
    ]);
    if (error) alert("Error: " + error.message);
    else {
      alert("Restaurant ban gaya!");
      setName(""); setPhone(""); setLoginId(""); setPassword("");
      loadRestaurants();
    }
  };

  return (
    <div style={{ padding: 20, maxWidth: 600, margin: "auto", fontFamily: "sans-serif" }}>
      <h1>Super Admin - Din 1</h1>
      <input placeholder="Restaurant Name" value={name} onChange={e => setName(e.target.value)} style={{ display: "block", width: "100%", padding: 10, marginBottom: 10 }} />
      <input placeholder="Phone - 0300xxxxxxx" value={phone} onChange={e => setPhone(e.target.value)} style={{ display: "block", width: "100%", padding: 10, marginBottom: 10 }} />
      <input placeholder="Login ID - jese lahore1" value={loginId} onChange={e => setLoginId(e.target.value)} style={{ display: "block", width: "100%", padding: 10, marginBottom: 10 }} />
      <input placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} style={{ display: "block", width: "100%", padding: 10, marginBottom: 10 }} />
      <input type="number" value={tableLimit} onChange={e => setTableLimit(Number(e.target.value))} style={{ display: "block", width: "100%", padding: 10, marginBottom: 10 }} />
      <button onClick={createRestaurant} style={{ padding: "12px 20px", background: "black", color: "white", width: "100%" }}>Restaurant Banao</button>

      <h2 style={{ marginTop: 30 }}>Bane Hue Restaurants</h2>
      {restaurants.map((r: any) => (
        <div key={r.id} style={{ border: "1px solid #ddd", padding: 10, marginBottom: 10 }}>
          <b>{r.name}</b> - {r.phone} - Tables: {r.table_limit} - ID: {r.login_id}
        </div>
      ))}
    </div>
  );
}