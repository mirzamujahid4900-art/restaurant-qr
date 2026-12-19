"use client";
import { useState, useEffect } from "react";

type Item = { id: number; name: string; price: number; category: string };

const INITIAL_MENU: Item[] = [
  { id: 1, name: "Chicken Biryani", price: 350, category: "Biryani" },
  { id: 2, name: "Beef Biryani", price: 400, category: "Biryani" },
  { id: 3, name: "Chicken Karahi", price: 900, category: "Karahi" },
  { id: 4, name: "Daal Mash", price: 250, category: "Daal" },
  { id: 5, name: "Chicken Tikka", price: 450, category: "BBQ" },
  { id: 6, name: "Naan", price: 40, category: "Roti" },
];

export default function Home() {
  const [menuItems, setMenuItems] = useState<Item[]>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("mirza-menu");
      if (saved) return JSON.parse(saved);
    }
    return INITIAL_MENU;
  });

  const [showAdmin, setShowAdmin] = useState(false);
  const [newName, setNewName] = useState("");
  const [newPrice, setNewPrice] = useState("");
  const [newCategory, setNewCategory] = useState("Biryani");

  // Permanent Save - Refresh ke baad bhi rahega
  useEffect(() => {
    localStorage.setItem("mirza-menu", JSON.stringify(menuItems));
  }, [menuItems]);

  const addItem = () => {
    if (!newName || !newPrice) return;
    setMenuItems([...menuItems, { id: Date.now(), name: newName, price: Number(newPrice), category: newCategory }]);
    setNewName(""); setNewPrice("");
  };

  const updatePrice = (id: number, price: number) => {
    setMenuItems(menuItems.map((i) => i.id === id ? { ...i, price } : i));
  };

  const deleteItem = (id: number) => {
    setMenuItems(menuItems.filter((i) => i.id !== id));
  };

  return (
    <div style={{ fontFamily: "sans-serif", maxWidth: 800, margin: "auto", padding: 20 }}>
      <div style={{ background: "#f97316", color: "white", padding: 20, borderRadius: 12, textAlign: "center" }}>
        <h1 style={{ fontSize: 32, margin: 0 }}>Mirza Hotel</h1>
        <p>Chakwal Road Jhelum - Mirza Mujahid</p>
        <button onClick={() => setShowAdmin(!showAdmin)} style={{ background: "white", color: "#f97316", border: "none", padding: "10px 20px", borderRadius: 20, fontWeight: "bold", cursor: "pointer" }}>
          Menu Edit Karo
        </button>
      </div>

      {showAdmin && (
        <div style={{ border: "2px solid #f97316", padding: 15, borderRadius: 12, marginTop: 15 }}>
          <h2>Admin Panel</h2>
          <h3>Add New Item</h3>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <input value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="Item Name" style={{ padding: 10, flex: 1 }} />
            <input value={newPrice} onChange={(e) => setNewPrice(e.target.value)} placeholder="Price" type="number" style={{ padding: 10, width: 100 }} />
            <input value={newCategory} onChange={(e) => setNewCategory(e.target.value)} placeholder="Category" style={{ padding: 10, width: 120 }} />
            <button onClick={addItem} style={{ background: "#16a34a", color: "white", border: "none", padding: "10px 20px", borderRadius: 8, cursor: "pointer" }}>+ Add Karo</button>
          </div>

          <h3 style={{ marginTop: 20 }}>Edit Menu - Price Change Karo</h3>
          {menuItems.map((item) => (
            <div key={item.id} style={{ display: "flex", gap: 8, alignItems: "center", borderBottom: "1px solid #eee", padding: "8px 0" }}>
              <span style={{ flex: 1 }}>{item.name} - {item.category}</span>
              <span>Rs.</span>
              <input type="number" value={item.price} onChange={(e) => updatePrice(item.id, Number(e.target.value))} style={{ width: 80, padding: 6 }} />
              <button onClick={() => deleteItem(item.id)} style={{ background: "#ef4444", color: "white", border: "none", padding: "6px 12px", borderRadius: 6, cursor: "pointer" }}>Delete</button>
            </div>
          ))}
        </div>
      )}

      <h2 style={{ marginTop: 25 }}>Hamara Menu</h2>
      {menuItems.map((item) => (
        <div key={item.id} style={{ display: "flex", justifyContent: "space-between", padding: "12px 0", borderBottom: "1px solid #eee" }}>
          <span><b>{item.name}</b> <small>({item.category})</small></span>
          <b>Rs. {item.price}</b>
        </div>
      ))}
      <p style={{ textAlign: "center", color: "#888", marginTop: 30 }}>Mirza Hotel - Shukriya!</p>
    </div>
  );
}