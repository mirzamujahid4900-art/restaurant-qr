"use client";
import { useState, useEffect } from "react";
import { supabase } from "../../lip/supabaseclient";
import { useParams } from "next/navigation";

export default function CustomerMenu() {
  const params = useParams();
  const loginId = params.login_id as string;
  const [restaurant, setRestaurant] = useState<any>(null);
  const [items, setItems] = useState<any[]>([]);
  const [cart, setCart] = useState<any[]>([]);
  const [tableNo, setTableNo] = useState("T1");

  useEffect(() => {
    if (loginId) loadAll();
  }, [loginId]);

  const loadAll = async () => {
    const { data: rest } = await supabase.from("restaurants").select("*").eq("login_id", loginId).single();
    if (rest) {
      setRestaurant(rest);
      const { data: menu } = await supabase.from("menu_items").select("*").eq("restaurant_id", rest.id);
      if (menu) setItems(menu);
    }
  };

  const addToCart = (dish: any) => setCart([...cart, dish]);
  const total = cart.reduce((s, i) => s + Number(i.price), 0);

  const placeOrder = async () => {
    if (cart.length === 0) return alert("Pehle koi dish select karo");
    const { error } = await supabase.from("orders").insert({
      restaurant_id: restaurant.id,
      table_no: tableNo,
      items: cart,
      total: total,
      status: "new"
    });
    if (error) alert("Error: " + error.message);
    else { alert("Order ho gaya! Total Rs. " + total); setCart([]); }
  };

  if (!restaurant) return <p style={{ padding: 20 }}>Loading Menu...</p>;

  return (
    <div style={{ padding: 20, maxWidth: 500, margin: "auto", fontFamily: "sans-serif" }}>
      <h1>{restaurant.name}</h1>
      <p>Table No: <input value={tableNo} onChange={e => setTableNo(e.target.value)} style={{ padding: 8, width: 80 }} /></p>
      {items.map((it) => (
        <div key={it.id} style={{ border: "1px solid #eee", padding: 12, marginBottom: 10, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div><b>{it.name}</b><br /><span>{it.category} - Rs. {it.price}</span></div>
          <button onClick={() => addToCart(it)} style={{ padding: "8px 15px", background: "black", color: "white" }}>+ Add</button>
        </div>
      ))}
      <div style={{ border: "2px solid black", padding: 15, marginTop: 20 }}>
        <h3>Cart ({cart.length}) - Total: Rs. {total}</h3>
        {cart.map((c, i) => <p key={i}>{c.name} - Rs. {c.price}</p>)}
        <button onClick={placeOrder} style={{ padding: "12px 20px", background: "green", color: "white", width: "100%" }}>Order Karo</button>
      </div>
    </div>
  );
}