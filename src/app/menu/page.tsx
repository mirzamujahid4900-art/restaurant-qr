"use client";
import { useState, useEffect } from "react";
import { supabase } from "../lip/supabaseclient";

export default function Menu() {
  const [restaurant, setRestaurant] = useState<any>(null);
  const [items, setItems] = useState<any[]>([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("Main Course");

  useEffect(() => {
    const saved = localStorage.getItem("restaurant");
    if (saved) {
      const r = JSON.parse(saved);
      setRestaurant(r);
      loadMenu(r.id);
    } else {
      window.location.href = "/login";
    }
  }, []);

  const loadMenu = async (restId: string) => {
    const { data } = await supabase.from("menu_items").select("*").eq("restaurant_id", restId);
    if (data) setItems(data);
  };

  const addDish = async () => {
    if (!name || !price) return alert("Naam aur Price likho bhai");
    const { error } = await supabase.from("menu_items").insert({
      restaurant_id: restaurant.id,
      name: name,
      price: Number(price),
      category: category,
      is_available: true,
    });
    if (error) alert("Error: " + error.message);
    else {
      alert("Dish add ho gaya!");
      setName(""); setPrice("");
      loadMenu(restaurant.id);
    }
  };

  if (!restaurant) return <p style={{ padding: 20 }}>Loading...</p>;

  return (
    <div style={{ padding: 20, maxWidth: 700, margin: "auto", fontFamily: "sans-serif" }}>
      <h1>{restaurant.name} - Menu</h1>
      <div style={{ border: "1px solid #ddd", padding: 15, marginTop: 15 }}>
        <h3>Nayi Dish Add Karo</h3>
        <input placeholder="Dish ka Naam - jaise Chicken Karahi" value={name} onChange={e => setName(e.target.value)} style={{ display: "block", width: "100%", padding: 10, marginBottom: 10 }} />
        <input placeholder="Price - jaise 1200" type="number" value={price} onChange={e => setPrice(e.target.value)} style={{ display: "block", width: "100%", padding: 10, marginBottom: 10 }} />
        <select value={category} onChange={e => setCategory(e.target.value)} style={{ display: "block", width: "100%", padding: 10, marginBottom: 10 }}>
          <option>Main Course</option><option>BBQ</option><option>Fast Food</option><option>Drinks</option><option>Dessert</option>
        </select>
        <button onClick={addDish} style={{ padding: "12px 20px", background: "black", color: "white", width: "100%" }}>Dish Add Karo</button>
      </div>

      <h3 style={{ marginTop: 20 }}>Menu List ({items.length})</h3>
      {items.map((it) => (
        <div key={it.id} style={{ border: "1px solid #eee", padding: 10, marginBottom: 8, display: "flex", justifyContent: "space-between" }}>
          <span>{it.name} - {it.category}</span>
          <b>Rs. {it.price}</b>
        </div>
      ))}
      <br />
      <button onClick={() => window.location.href = "/dashboard"}>Dashboard Wapas</button>
    </div>
  );
}