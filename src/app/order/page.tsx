"use client";
import { useState } from "react";

export default function OrdersPage() {
  const [orders, setOrders] = useState([
    { id: 1, customer: "Ahmed", table: "Table 5", items: "1x Karahi, 2x Cold Drink", total: "2100", status: "Pending" },
    { id: 2, customer: "Fatima", table: "Table 2", items: "2x Biryani", total: "1300", status: "Preparing" },
    { id: 3, customer: "Ali", table: "Takeaway", items: "1x Burger", total: "950", status: "Served" },
  ]);

  const [customer, setCustomer] = useState("");
  const [table, setTable] = useState("Table 1");
  const [items, setItems] = useState("");
  const [total, setTotal] = useState("");

  const addOrder = () => {
    if (!customer || !total) return alert("Customer aur Total likho!");
    setOrders([{ id: Date.now(), customer, table, items, total, status: "Pending" }, ...orders]);
    setCustomer(""); setItems(""); setTotal("");
    alert("Order add ho gaya!");
  };

  const changeStatus = (id: number, newStatus: string) => {
    setOrders(orders.map(o => o.id === id ? { ...o, status: newStatus } : o));
  };

  const inputStyle: any = { padding: 10, border: "1px solid #ddd", borderRadius: 8, width: "100%", marginBottom: 10 };

  const getColor = (s: string) => s === "Pending" ? "#ff9800" : s === "Preparing" ? "#2196F3" : "green";

  return (
    <div style={{ padding: 20, maxWidth: 1000, margin: "0 auto" }}>
      <h1>Orders</h1>
      <p>Yahan saare orders aayenge</p>

      <div style={{ padding: 20, border: "1px solid #ddd", borderRadius: 12, background: "#f9f9f9" }}>
        <h3>➕ Naya Order</h3>
        <input style={inputStyle} placeholder="Customer naam - Ahmed" value={customer} onChange={(e) => setCustomer(e.target.value)} />
        <select style={inputStyle} value={table} onChange={(e) => setTable(e.target.value)}>
          <option>Table 1</option><option>Table 2</option><option>Table 3</option><option>Table 4</option><option>Table 5</option><option>Takeaway</option><option>Home Delivery</option>
        </select>
        <input style={inputStyle} placeholder="Kya order kiya? - 1x Karahi, 2x Drink" value={items} onChange={(e) => setItems(e.target.value)} />
        <input style={inputStyle} placeholder="Total - 2100" value={total} onChange={(e) => setTotal(e.target.value)} />
        <button onClick={addOrder} style={{ padding: "10px 20px", background: "black", color: "white", border: "none", borderRadius: 8, cursor: "pointer" }}>Add Order</button>
      </div>

      <div style={{ display: "grid", gap: 14, marginTop: 20 }}>
        {orders.map((o) => (
          <div key={o.id} style={{ border: "1px solid #ddd", borderRadius: 12, padding: 16, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <b>Order #{o.id} - {o.customer} ({o.table})</b>
              <p style={{ color: "#666", margin: "4px 0" }}>{o.items}</p>
              <b style={{ color: "green" }}>Rs. {o.total}</b>
            </div>
            <div style={{ textAlign: "right" }}>
              <span style={{ background: getColor(o.status), color: "white", padding: "5px 12px", borderRadius: 20, fontSize: 13 }}>{o.status}</span>
              <div style={{ marginTop: 10 }}>
                <button onClick={() => changeStatus(o.id, "Preparing")} style={{ padding: "6px 10px", marginRight: 5, cursor: "pointer" }}>Preparing</button>
                <button onClick={() => changeStatus(o.id, "Served")} style={{ padding: "6px 10px", background: "green", color: "white", border: "none", borderRadius: 6, cursor: "pointer" }}>Served ✅</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <a href="/" style={{ display: "inline-block", marginTop: 24 }}>← Back to Home</a>
    </div>
  );
}