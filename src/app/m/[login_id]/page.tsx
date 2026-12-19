"use client";
import { useState, useEffect } from "react";
import { useParams, useSearchParams } from "next/navigation";

export default function CustomerMenu() {
  const params = useParams();
  const searchParams = useSearchParams();
  const loginId = params.login_id as string;

  const [restaurant, setRestaurant] = useState<any>(null);
  const [menuItems, setMenuItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [tableNo, setTableNo] = useState("T1");
  const [customerName, setCustomerName] = useState("");
  const [cart, setCart] = useState<any[]>([]);
  const [showCart, setShowCart] = useState(false);

  // QR se Table Number lena - YEHI MAIN FIX HAI
  useEffect(() => {
    const t = searchParams.get("table");
    if (t) {
      if (t.startsWith("T")) setTableNo(t);
      else setTableNo("T" + t);
    }
  }, [searchParams]);

  useEffect(() => {
    const all = JSON.parse(localStorage.getItem("restaurants") || "[]");
    const found = all.find((r: any) => r.login_id === loginId);
    if (found) {
      setRestaurant(found);
      setMenuItems(found.menu || []);
    }
    // Purana single restaurant wala data bhi check karo
    if (!found) {
      const single = JSON.parse(localStorage.getItem("restaurant") || "null");
      if (single && single.login_id === loginId) {
        setRestaurant(single);
        setMenuItems(single.menu || []);
      }
    }
    setLoading(false);
  }, [loginId]);

  const addToCart = (item: any) => {
    setCart([...cart, item]);
  };

  const removeFromCart = (index: number) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
  };

  const total = cart.reduce((sum, item) => sum + Number(item.price || 0), 0);

  const placeOrder = () => {
    if (cart.length === 0) return alert("Cart is empty!");
    if (!customerName) return alert("Please enter your name!");

    const newOrder = {
      id: Date.now(),
      restaurant: restaurant.login_id,
      restaurantName: restaurant.name,
      table: tableNo,
      customerName: customerName,
      items: cart,
      total: total,
      status: "Pending",
      time: new Date().toLocaleString(),
    };

    const oldOrders = JSON.parse(localStorage.getItem("orders") || "[]");
    oldOrders.push(newOrder);
    localStorage.setItem("orders", JSON.stringify(oldOrders));

    alert("Order Placed! Table " + tableNo + " - Thank you " + customerName);
    setCart([]);
    setShowCart(false);
    setCustomerName("");
  };

  if (loading) return <p style={{ padding: 20 }}>Loading Menu...</p>;
  if (!restaurant) return <p style={{ padding: 20 }}>Restaurant Not Found!</p>;

  return (
    <div style={{ padding: 15, maxWidth: 600, margin: "auto", fontFamily: "sans-serif" }}>
      <h1 style={{ textAlign: "center" }}>{restaurant.name}</h1>
      <p style={{ textAlign: "center", background: "#000", color: "#fff", padding: 10, fontSize: 20, fontWeight: "bold" }}>
        TABLE {tableNo}
      </p>
      <p style={{ textAlign: "center" }}>Welcome! Select items and place your order.</p>

      <input
        placeholder="Enter Your Name"
        value={customerName}
        onChange={(e) => setCustomerName(e.target.value)}
        style={{ width: "100%", padding: 12, fontSize: 16, marginBottom: 15, boxSizing: "border-box" }}
      />

      {menuItems.length === 0 && <p>No menu items yet. Please ask restaurant.</p>}

      {menuItems.map((item: any, i: number) => (
        <div key={i} style={{ border: "1px solid #ddd", padding: 12, marginBottom: 10, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <b>{item.name}</b>
            <p style={{ margin: 0, color: "#666" }}>{item.description || ""}</p>
            <b>Rs {item.price}</b>
          </div>
          <button onClick={() => addToCart(item)} style={{ padding: "8px 15px", background: "#16a34a", color: "white", border: "none", fontSize: 16 }}>Add +</button>
        </div>
      ))}

      {cart.length > 0 && (
        <button onClick={() => setShowCart(!showCart)} style={{ width: "100%", padding: 15, background: "black", color: "white", fontSize: 18, border: "none", position: "sticky", bottom: 10 }}>
          View Cart ({cart.length}) - Rs {total}
        </button>
      )}

      {showCart && (
        <div style={{ border: "2px solid black", padding: 15, marginTop: 15 }}>
          <h3>Your Order - {tableNo}</h3>
          {cart.map((item: any, i: number) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
              <span>{item.name} - Rs {item.price}</span>
              <button onClick={() => removeFromCart(i)}>Remove</button>
            </div>
          ))}
          <h3>Total: Rs {total}</h3>
          <button onClick={placeOrder} style={{ width: "100%", padding: 12, background: "#16a34a", color: "white", fontSize: 18, border: "none" }}>Place Order</button>
        </div>
      )}
    </div>
  );
}