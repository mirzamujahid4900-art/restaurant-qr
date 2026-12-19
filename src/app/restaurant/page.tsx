
"use client";
import { useState, useEffect, useRef } from "react";

type Dish = { id:number, name:string, price:number, cat:string, stock:number, img:string };
type InvItem = { id:number, name:string, qty:number, unit:string, barcode:string };
type Order = { id:number, dish:string, qty:number, total:number, pay:string, time:string, table:string, status:string, paid:boolean, date:string };
type TableT = { id:number, name:string, ownerId:string };

const INITIAL: Dish[] = [
  { id:1, name:"Chicken Biryani", price:450, cat:"Biryani", stock:20, img:"🍛" },
  { id:2, name:"Chicken Karahi", price:1200, cat:"Karahi", stock:10, img:"🍲" },
  { id:3, name:"Zinger Burger", price:550, cat:"Fast Food", stock:15, img:"🍔" },
  { id:4, name:"Chicken Tikka", price:650, cat:"BBQ", stock:12, img:"🍢" },
  { id:5, name:"Chicken Kabab", price:350, cat:"BBQ", stock:30, img:"🍡" },
];

const C = { green:"#0F9D58", dark:"#111827", grey:"#F3F4F6", border:"#E5E7EB", text2:"#6B7280", orange:"#F97316", red:"#EF4444", blue:"#2563EB" };
const card: any = { background:"white", border:`1px solid ${C.border}`, borderRadius:16, padding:20, boxShadow:"0 1px 3px rgba(0,0,0,0.05)" };
const btnGreen: any = { background:C.green, color:"white", border:"none", borderRadius:10, padding:"11px 18px", fontWeight:700, cursor:"pointer" };
const btnDark: any = { background:C.dark, color:"white", border:"none", borderRadius:10, padding:"10px 16px", fontWeight:600, cursor:"pointer" };
const input: any = { width:"100%", padding:12, border:`1px solid ${C.border}`, borderRadius:10, boxSizing:"border-box" as const, outline:"none", fontSize:14 };
const inputS: any = { padding:11, border:`1px solid ${C.border}`, borderRadius:10, outline:"none" };

export default function RestaurantPage(){
  const [lang, setLang] = useState<"EN"|"UR">("UR");
  const [view, setView] = useState<"customer"|"login"|"owner"|"kitchen"|"admin"|"counter">("customer");
  const [ownerId] = useState("LHR-001");
  const [restName] = useState("Lahore Biryani House");
  const [dishes, setDishes] = useState<Dish[]>(INITIAL);
  const [inventory, setInventory] = useState<InvItem[]>([{ id:1, name:"Chicken", qty:50, unit:"kg", barcode:"123456" },{ id:2, name:"Rice - Biryani", qty:40, unit:"kg", barcode:"789012" },{ id:3, name:"Oil", qty:20, unit:"litre", barcode:"345678" }]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [tables, setTables] = useState<TableT[]>([{id:1,name:"Table 1",ownerId:"LHR-001"},{id:2,name:"Table 2",ownerId:"LHR-001"},{id:3,name:"Table 3",ownerId:"LHR-001"}]);
  const [cart, setCart] = useState<{dish:Dish, qty:number}[]>([]);
  const [payMethod, setPayMethod] = useState("Cash at Counter");
  const [ownerTab, setOwnerTab] = useState("dashboard");
  const [loginPass, setLoginPass] = useState("");
  const [showPay, setShowPay] = useState(false);
  const [lastBill, setLastBill] = useState<Order[]|null>(null);
  const [newDish, setNewDish] = useState({ name:"", price:"", stock:"", cat:"BBQ" });
  const [newInv, setNewInv] = useState({ name:"", qty:"", unit:"kg", barcode:"" });
  const [barcodeInput, setBarcodeInput] = useState("");
  const [scanMode, setScanMode] = useState(false);
  const [payments, setPayments] = useState({ jazz:"0300-1234567", easy:"0300-1234567", bank:"Meezan Bank - PK00MEZN0000001234567890", bankName:"Lahore Biryani House" });
  const [selectedTable, setSelectedTable] = useState("Counter / Walk-in");
  const [ownerPass, setOwnerPass] = useState("1234");
  const [ownerPhone, setOwnerPhone] = useState("03001234567");
  const [showForgot, setShowForgot] = useState(false);
  const [forgotId, setForgotId] = useState(""); const [forgotPhone, setForgotPhone] = useState(""); const [newPassRecover, setNewPassRecover] = useState("");
  const [oldPassChange, setOldPassChange] = useState(""); const [newPassChange, setNewPassChange] = useState("");
  const [showSale, setShowSale] = useState(false);
  const [saleFilter, setSaleFilter] = useState("All");
  const [counterSound, setCounterSound] = useState(true);
  const [newOrderAlert, setNewOrderAlert] = useState(false);
  const prevOrderCount = useRef(0);
  const [activeRests] = useState([
    { id:"LHR-001", name:"Lahore Biryani House", owner:"Mirza Mujahid", status:"Active", orders:12, sale:8450, lastActive:"2 min pehle" },
    { id:"LHR-002", name:"Karachi Nihari House", owner:"Ahmed Ali", status:"Active", orders:8, sale:5200, lastActive:"5 min pehle" },
    { id:"ISB-001", name:"Islamabad BBQ", owner:"Usman Khan", status:"Offline", orders:0, sale:0, lastActive:"2 ghante pehle" },
  ]);

  const T = {
    EN: { title:"What will you eat today?", sub:"Fresh, Hot & Tasty • Fast Service", add:"Add to Cart", checkout:"Checkout", payTitle:"How do you want to pay?", confirm:"Confirm Order", login:"Owner Login", dash:"Dashboard", inv:"Inventory", menu:"Menu", pay:"Payments", qr:"QR Code", kitchen:"Kitchen", sale:"Today's Sale", orders:"Total Orders", addDish:"Add New Dish", addInv:"Add Inventory Item", scan:"Scan Barcode", table:"Table QR Codes", bill:"BILL / SLIP", admin:"My Dashboard", back:"Back", logout:"Logout", print:"Print Bill", settings:"Settings", counter:"Counter", sales:"Sales" },
    UR: { title:"Aaj Kya Khayenge?", sub:"Fresh, Garam aur Tasty • Fast Service", add:"Add to Cart", checkout:"Checkout", payTitle:"Pay Kaise Karna Hai?", confirm:"Order Confirm Karo", login:"Owner Login", dash:"Dashboard", inv:"Inventory", menu:"Menu", pay:"Payments", qr:"QR Code", kitchen:"Kitchen", sale:"Aaj Ki Sale", orders:"Total Orders", addDish:"Nayi Dish Add Karo", addInv:"Inventory Me Cheez Add Karo", scan:"Barcode Scan Karo", table:"Table QR Codes", bill:"BILL / SLIP", admin:"My Dashboard", back:"Wapis", logout:"Logout", print:"Print Bill", settings:"Settings", counter:"Counter", sales:"Sales" }
  }[lang];

  useEffect(()=>{ try{ const d=localStorage.getItem("final_v2_d"); if(d) setDishes(JSON.parse(d)); const o=localStorage.getItem("final_v2_o"); if(o){ setOrders(JSON.parse(o)); prevOrderCount.current = JSON.parse(o).length; } const inv=localStorage.getItem("final_v2_inv"); if(inv) setInventory(JSON.parse(inv)); const t=localStorage.getItem("final_v2_t"); if(t) setTables(JSON.parse(t)); const p=localStorage.getItem("final_v2_pay"); if(p) setPayments(JSON.parse(p)); const sp=localStorage.getItem("owner_pass"); if(sp) setOwnerPass(sp); const sph=localStorage.getItem("owner_phone"); if(sph) setOwnerPhone(sph); }catch(e){} const q=new URLSearchParams(window.location.search); if(q.get("kitchen")==="true") setView("kitchen"); if(q.get("admin")==="true") setView("admin"); if(q.get("counter")==="true") setView("counter"); if(q.get("table")) setSelectedTable("Table "+q.get("table")); },[]);
  useEffect(()=>{ localStorage.setItem("final_v2_d", JSON.stringify(dishes)); },[dishes]);
  useEffect(()=>{ localStorage.setItem("final_v2_o", JSON.stringify(orders)); },[orders]);
  useEffect(()=>{ localStorage.setItem("final_v2_inv", JSON.stringify(inventory)); },[inventory]);
  useEffect(()=>{ localStorage.setItem("final_v2_t", JSON.stringify(tables)); },[tables]);
  useEffect(()=>{ localStorage.setItem("final_v2_pay", JSON.stringify(payments)); },[payments]);
  useEffect(()=>{ localStorage.setItem("owner_pass", ownerPass); },[ownerPass]);
  useEffect(()=>{ localStorage.setItem("owner_phone", ownerPhone); },[ownerPhone]);

  useEffect(()=>{
    if(orders.length > prevOrderCount.current){
      if(view==="counter" || view==="owner"){ setNewOrderAlert(true); if(counterSound){ try{ const ctx = new (window as any).AudioContext(); const osc = ctx.createOscillator(); const gain = ctx.createGain(); osc.connect(gain); gain.connect(ctx.destination); osc.frequency.value=880; osc.type="sine"; gain.gain.value=0.2; osc.start(); setTimeout(()=>{ osc.frequency.value=660; },200); setTimeout(()=>{ osc.stop(); ctx.close(); },600); }catch(e){} } setTimeout(()=>setNewOrderAlert(false), 8000); }
    }
    prevOrderCount.current = orders.length;
  },[orders]);

  const totalSale = orders.reduce((a,o)=>a+o.total,0);
  const todaySale = orders.filter(o=>o.date===new Date().toDateString()).reduce((a,o)=>a+o.total,0);
  const cartTotal = cart.reduce((a,c)=>a+c.dish.price*c.qty,0);
  const addToCart = (d:Dish)=>{ if(d.stock<=0) return; const ex=cart.find(c=>c.dish.id===d.id); if(ex) setCart(cart.map(c=>c.dish.id===d.id?{...c,qty:c.qty+1}:c)); else setCart([...cart,{dish:d,qty:1}]); };
  const placeOrder = ()=>{ if(cart.length===0) return; const newOrders = cart.map((c,i)=>({ id:Date.now()+i, dish:c.dish.name, qty:c.qty, total:c.dish.price*c.qty, pay:payMethod, time:new Date().toLocaleTimeString(), date:new Date().toDateString(), table:selectedTable, status:"New", paid:false })); setOrders([...orders, ...newOrders]); setDishes(dishes.map(d=>{ const f=cart.find(c=>c.dish.id===d.id); return f?{...d, stock:Math.max(0,d.stock-f.qty)}:d; })); setLastBill(newOrders); setCart([]); setShowPay(false); };
  const handleBarcode = ()=>{ if(!barcodeInput) return alert("Barcode likho!"); const found = inventory.find(i=>i.barcode===barcodeInput); if(found){ setInventory(inventory.map(i=>i.id===found.id?{...i, qty:i.qty+1}:i)); alert(found.name+" +1 ho gaya!"); } else { const nm = prompt("Nayi cheez ka naam: "+barcodeInput) || "New Item "+barcodeInput; setInventory([...inventory,{id:Date.now(), name:nm, qty:1, unit:"pcs", barcode:barcodeInput}]); } setBarcodeInput(""); setScanMode(false); };

  // COUNTER VIEW
  if(view==="counter") return (
    <div style={{minHeight:"100vh", background:"#F8FAFC", fontFamily:"Inter, sans-serif"}}>
      <div style={{background:"white", borderBottom:`1px solid ${C.border}`, padding:"14px 20px", display:"flex", justifyContent:"space-between", alignItems:"center", position:"sticky", top:0, zIndex:10, flexWrap:"wrap", gap:10}}>
        <div style={{display:"flex", alignItems:"center", gap:12}}><div style={{width:44, height:44, background:C.dark, borderRadius:12, display:"flex", alignItems:"center", justifyContent:"center", fontSize:22}}>🧾</div><div><b style={{fontSize:19}}>Counter • {restName}</b><div style={{fontSize:12, color:C.text2}}>Owner ID: {ownerId} • Live</div></div></div>
        <div style={{display:"flex", gap:8, alignItems:"center"}}><label style={{fontSize:13, display:"flex", alignItems:"center", gap:6, background:"#F3F4F6", padding:"8px 12px", borderRadius:20}}><input type="checkbox" checked={counterSound} onChange={e=>setCounterSound(e.target.checked)} /> 🔊 Awaz {counterSound?"ON":"OFF"}</label><button onClick={()=>setView("customer")} style={btnDark}>← Customer</button><button onClick={()=>setView("owner")} style={btnGreen}>Owner Dashboard</button></div>
      </div>
      {newOrderAlert && <div style={{background:C.red, color:"white", padding:"14px 20px", textAlign:"center", fontWeight:800, fontSize:17}}>🔔 NAYA ORDER AAYA HAI! Neeche dekho - Bill Print Karo!</div>}
      <div style={{maxWidth:1200, margin:"0 auto", padding:20}}>
        <div style={{display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))", gap:12, marginBottom:20}}>
          <div style={card}><div style={{fontSize:13, color:C.text2}}>⏳ Pending - Paisa Lena Hai</div><b style={{fontSize:28, color:C.red}}>{orders.filter(o=>!o.paid).length}</b></div>
          <div style={card}><div style={{fontSize:13, color:C.text2}}>✅ Paid</div><b style={{fontSize:28, color:C.green}}>{orders.filter(o=>o.paid).length}</b></div>
          <div style={card}><div style={{fontSize:13, color:C.text2}}>💰 Aaj Ki Sale <button onClick={()=>setShowSale(!showSale)} style={{marginLeft:6, padding:"3px 8px", borderRadius:20, border:`1px solid ${C.border}`, background:"white", cursor:"pointer", fontSize:11}}>{showSale?"🙈":"👁️"}</button></div><b style={{fontSize:28}}>{showSale?`Rs. ${todaySale.toLocaleString()}`:"Rs. ••••••"}</b></div>
          <div style={card}><div style={{fontSize:13, color:C.text2}}>💵 Pending Paisa</div><b style={{fontSize:28, color:C.orange}}>{showSale?`Rs. ${orders.filter(o=>!o.paid).reduce((a,o)=>a+o.total,0)}`:"Rs. ••••••"}</b></div>
        </div>
        <div style={{display:"flex", justifyContent:"space-between"}}><h2 style={{margin:0}}>Counter Orders</h2><button onClick={()=>{ const t = { id:Date.now(), dish:"Chicken Biryani", qty:2, total:900, pay:"Cash at Counter", time:new Date().toLocaleTimeString(), date:new Date().toDateString(), table:"Table 2", status:"New", paid:false }; setOrders([...orders, t]); }} style={{padding:"10px 16px", background:"white", border:`1px solid ${C.border}`, borderRadius:10, cursor:"pointer"}}>+ Test Order Bhejo</button></div>
        {orders.length===0 ? <div style={{...card, textAlign:"center", padding:50, marginTop:16}}><div style={{fontSize:50}}>🧾</div><h3>Abhi Koi Order Nahi</h3><p style={{color:C.text2}}>Customer order karega to yahan awaz ke sath aa jayega.</p><button onClick={()=>setView("customer")} style={btnGreen}>Customer Menu →</button></div> : (
          <div style={{display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(300px,1fr))", gap:16, marginTop:16}}>
            {orders.slice().reverse().map(o=>(
              <div key={o.id} style={{...card, borderTop:`4px solid ${o.paid?C.green:C.red}`}}>
                <div style={{display:"flex", justifyContent:"space-between"}}><span style={{background:o.paid?"#DCFCE7":"#FEE2E2", color:o.paid?"#166534":"#991B1B", padding:"5px 10px", borderRadius:20, fontSize:12, fontWeight:700}}>{o.paid?"✅ PAID":"⏳ PENDING"}</span><span style={{fontSize:12, color:C.text2}}>{o.time}</span></div>
                <div style={{margin:"14px 0", background:"#F9FAFB", padding:14, borderRadius:12, border:"1px dashed #D1D5DB"}}><div style={{textAlign:"center", fontWeight:800}}>🍛 {restName}</div><div style={{textAlign:"center", fontSize:11, color:C.text2}}>BILL • {o.table} • {o.date}</div><hr/><div style={{display:"flex", justifyContent:"space-between"}}><span>{o.dish} x {o.qty}</span><b>Rs. {o.total}</b></div><hr/><div style={{display:"flex", justifyContent:"space-between", fontWeight:800}}><span>Total</span><span>Rs. {o.total}</span></div><div style={{fontSize:12, color:C.text2, marginTop:6}}>Pay: {o.pay} • Kitchen: {o.status}</div></div>
                <div style={{display:"flex", gap:8}}><button onClick={()=>window.print()} style={{flex:1, padding:11, background:C.dark, color:"white", border:"none", borderRadius:10, fontWeight:700, cursor:"pointer"}}>🖨️ Print</button>{!o.paid ? <button onClick={()=>setOrders(orders.map(x=>x.id===o.id?{...x, paid:true}:x))} style={{flex:1, padding:11, background:C.green, color:"white", border:"none", borderRadius:10, fontWeight:700, cursor:"pointer"}}>✅ Paid Karo</button> : <button onClick={()=>setOrders(orders.map(x=>x.id===o.id?{...x, paid:false}:x))} style={{flex:1, padding:11, background:"white", border:`1px solid ${C.border}`, borderRadius:10, cursor:"pointer"}}>Undo</button>}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  // ADMIN - MY DASHBOARD - SIRF YAHAN SE KHULEGA, OWNER SIDEBAR SE NAHI
  if(view==="admin") return (
    <div style={{minHeight:"100vh", background:C.grey, fontFamily:"Inter, sans-serif", padding:24}}>
      <div style={{maxWidth:1100, margin:"0 auto"}}>
        <div style={{display:"flex", justifyContent:"space-between"}}><div><h1 style={{margin:0, fontSize:28}}>My Dashboard</h1><p style={{color:C.text2}}>Sare Restaurants • Kon Active Hai - Ye Super Dashboard hai, Owner wale se alag hai</p></div><button onClick={()=>setView("customer")} style={btnDark}>← {T.back}</button></div>
        <div style={{display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))", gap:16, margin:"20px 0"}}>
          <div style={card}><div style={{color:C.text2, fontSize:13}}>Total Restaurants</div><div style={{fontSize:30, fontWeight:800}}>3</div></div>
          <div style={card}><div style={{color:C.text2, fontSize:13}}>● Active Abhi</div><div style={{fontSize:30, fontWeight:800, color:C.green}}>2 Online</div></div>
          <div style={card}><div style={{color:C.text2, fontSize:13}}>Aaj Ki Total Sale <button onClick={()=>setShowSale(!showSale)} style={{marginLeft:6, padding:"3px 8px", borderRadius:20, border:`1px solid ${C.border}`, background:"white", cursor:"pointer"}}>{showSale?"🙈":"👁️"}</button></div><div style={{fontSize:30, fontWeight:800}}>{showSale?"Rs. 13,650":"Rs. ••••••"}</div></div>
        </div>
        {activeRests.map(r=>(
          <div key={r.id} style={{...card, display:"flex", justifyContent:"space-between", flexWrap:"wrap", gap:12, marginBottom:12}}>
            <div><b style={{fontSize:17}}>🍛 {r.name}</b><div style={{fontSize:12, color:C.text2}}>ID: {r.id} • Owner: {r.owner} • {r.lastActive}</div><span style={{display:"inline-block", marginTop:8, background:r.status==="Active"?"#DCFCE7":"#FEE2E2", color:r.status==="Active"?"#166534":"#991B1B", padding:"5px 10px", borderRadius:20, fontSize:12, fontWeight:700}}>{r.status==="Active"?"● Active":"● Offline"}</span></div>
            <div style={{textAlign:"right"}}><div>Orders: <b>{r.orders}</b> • Sale: <b style={{color:C.green}}>{showSale?`Rs. ${r.sale}`:"Rs. ••••••"}</b></div><button onClick={()=>setView("owner")} style={{...btnGreen, marginTop:8}}>Open Dashboard →</button></div>
          </div>
        ))}
      </div>
    </div>
  );

  // KITCHEN
  if(view==="kitchen") return (
    <div style={{minHeight:"100vh", background:"#F8FAFC", fontFamily:"Inter, sans-serif"}}>
      <div style={{background:"white", borderBottom:`1px solid ${C.border}`, padding:"14px 20px", display:"flex", justifyContent:"space-between", alignItems:"center", position:"sticky", top:0, zIndex:10, flexWrap:"wrap", gap:10}}>
        <div style={{display:"flex", alignItems:"center", gap:12}}><div style={{width:44, height:44, background:C.green, borderRadius:12, display:"flex", alignItems:"center", justifyContent:"center", fontSize:22}}>👨‍🍳</div><div><b style={{fontSize:18}}>Kitchen Display • {restName}</b><div style={{fontSize:12, color:C.text2}}>Owner ID: <b style={{color:C.green}}>{ownerId}</b> • Live • {orders.filter(o=>o.status!=="Ready").length} Pending</div></div></div>
        <div style={{display:"flex", gap:8}}><button onClick={()=>setView("counter")} style={{padding:"8px 14px", borderRadius:20, border:`1px solid ${C.border}`, background:"white", cursor:"pointer"}}>🧾 Counter</button><button onClick={()=>setView("customer")} style={btnDark}>← Back</button></div>
      </div>
      <div style={{maxWidth:1200, margin:"0 auto", padding:20}}>
        <div style={{display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))", gap:12, marginBottom:20}}>
          <div style={card}><div style={{fontSize:13, color:C.text2}}>🆕 New</div><b style={{fontSize:26}}>{orders.filter(o=>o.status==="New").length}</b></div>
          <div style={card}><div style={{fontSize:13, color:C.text2}}>🔥 Cooking</div><b style={{fontSize:26, color:C.orange}}>{orders.filter(o=>o.status==="Cooking").length}</b></div>
          <div style={card}><div style={{fontSize:13, color:C.text2}}>✅ Ready</div><b style={{fontSize:26, color:C.green}}>{orders.filter(o=>o.status==="Ready").length}</b></div>
        </div>
        {orders.length===0 ? <div style={{...card, textAlign:"center", padding:50}}><div style={{fontSize:50}}>🍽️</div><h3>Koi Order Nahi</h3><p style={{color:C.text2}}>Customer order karega to yahan aa jayega.</p><button onClick={()=>setView("customer")} style={btnGreen}>Customer Menu →</button></div> : (
          <div style={{display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))", gap:16}}>
            {orders.slice().reverse().map(o=>(
              <div key={o.id} style={{...card, borderTop:`4px solid ${o.status==="Ready"?C.green:o.status==="Cooking"?C.orange:C.red}`}}>
                <div style={{display:"flex", justifyContent:"space-between"}}><span style={{background:"#F3F4F6", padding:"5px 10px", borderRadius:20, fontSize:12, fontWeight:700}}>📍 {o.table}</span><span style={{fontSize:12, color:C.text2}}>{o.time}</span></div>
                <h3 style={{margin:"14px 0 6px"}}>{o.dish} <span style={{color:C.green}}>x {o.qty}</span></h3>
                <p style={{fontSize:13, color:C.text2}}>Pay: {o.pay} • Rs. {o.total} • {o.paid?"✅ Paid":"⏳ Pending"}</p>
                {o.status==="New" && <button onClick={()=>setOrders(orders.map(x=>x.id===o.id?{...x, status:"Cooking"}:x))} style={{width:"100%", padding:11, background:C.orange, color:"white", border:"none", borderRadius:10, fontWeight:700, cursor:"pointer"}}>🔥 Cooking Start</button>}
                {o.status==="Cooking" && <button onClick={()=>setOrders(orders.map(x=>x.id===o.id?{...x, status:"Ready"}:x))} style={{width:"100%", padding:11, background:C.green, color:"white", border:"none", borderRadius:10, fontWeight:700, cursor:"pointer"}}>✅ Ready Karo</button>}
                {o.status==="Ready" && <div style={{textAlign:"center", padding:11, background:"#DCFCE7", color:"#166534", borderRadius:10, fontWeight:700}}>✅ Ready - Serve Karo</div>}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  // LOGIN
  if(view==="login") return (
    <div style={{minHeight:"100vh", background:C.grey, display:"flex", alignItems:"center", justifyContent:"center", padding:20, fontFamily:"Inter, sans-serif"}}>
      <div style={{...card, width:"100%", maxWidth:420, padding:28}}>
        <div style={{textAlign:"center"}}><div style={{width:60, height:60, background:"#DCFCE7", borderRadius:16, display:"flex", alignItems:"center", justifyContent:"center", fontSize:30, margin:"0 auto"}}>🍛</div><h2 style={{margin:"12px 0 4px"}}>{restName}</h2><p style={{color:C.text2, fontSize:13, margin:0}}>Owner ID: {ownerId}</p></div>
        <label style={{fontSize:13, fontWeight:600, display:"block", marginTop:20}}>Password</label>
        <input type="password" value={loginPass} onChange={e=>setLoginPass(e.target.value)} placeholder="Password" style={{...input, marginTop:6}}/>
        <button onClick={()=>{ if(loginPass===ownerPass) setView("owner"); else alert("Ghalat Password!"); }} style={{...btnGreen, width:"100%", marginTop:14, padding:13}}>Login - Dashboard →</button>
        <button onClick={()=>setShowForgot(!showForgot)} style={{width:"100%", padding:10, background:"transparent", border:"none", color:C.blue, cursor:"pointer", fontWeight:600}}>Forgot Password?</button>
        {showForgot && <div style={{background:"#EFF6FF", padding:14, borderRadius:12}}><input placeholder="Owner ID - LHR-001" value={forgotId} onChange={e=>setForgotId(e.target.value)} style={{...input, marginBottom:8}}/><input placeholder="Mobile - 03001234567" value={forgotPhone} onChange={e=>setForgotPhone(e.target.value)} style={{...input, marginBottom:8}}/><input placeholder="Naya Password" value={newPassRecover} onChange={e=>setNewPassRecover(e.target.value)} style={{...input, marginBottom:10}}/><button onClick={()=>{ if(forgotId!==ownerId) return alert("ID ghalat!"); if(forgotPhone!==ownerPhone) return alert("Mobile ghalat!"); if(!newPassRecover) return alert("Naya Pass likho!"); setOwnerPass(newPassRecover); alert("Ho gaya! Naya: "+newPassRecover); setShowForgot(false); setLoginPass(newPassRecover); }} style={{width:"100%", padding:11, background:C.blue, color:"white", border:"none", borderRadius:8, fontWeight:700, cursor:"pointer"}}>Recover Karo</button></div>}
        <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:8, marginTop:12}}><button onClick={()=>setView("counter")} style={{padding:11, background:C.dark, color:"white", border:"none", borderRadius:10, cursor:"pointer"}}>🧾 Counter</button><button onClick={()=>setView("kitchen")} style={{padding:11, background:C.dark, color:"white", border:"none", borderRadius:10, cursor:"pointer"}}>👨‍🍳 Kitchen</button><button onClick={()=>setView("customer")} style={{padding:11, background:"white", border:`1px solid ${C.border}`, borderRadius:10, cursor:"pointer"}}>← Customer</button><button onClick={()=>setView("admin")} style={{padding:11, background:"#F59E0B", color:"white", border:"none", borderRadius:10, cursor:"pointer"}}>👑 My Dash</button></div>
        <p style={{fontSize:11, color:C.text2, textAlign:"center", marginTop:12}}>Demo Pass: 1234 • ID: LHR-001 • Mobile: 03001234567</p>
      </div>
    </div>
  );

  // OWNER - MY DASHBOARD YAHAN SE HATA DIYA GAYA HAI
  if(view==="owner") return (
    <div style={{minHeight:"100vh", background:C.grey, fontFamily:"Inter, sans-serif", display:"flex"}}>
      <div style={{width:230, background:"white", borderRight:`1px solid ${C.border}`, padding:20, display:"flex", flexDirection:"column", gap:6, position:"sticky", top:0, height:"100vh"}}>
        <div style={{display:"flex", alignItems:"center", gap:10, marginBottom:16}}><div style={{width:40, height:40, background:C.green, borderRadius:10, display:"flex", alignItems:"center", justifyContent:"center", fontSize:20, color:"white"}}>🍛</div><div><b>{restName}</b><div style={{fontSize:11, color:C.text2}}>ID: {ownerId} • Owner + Counter</div></div></div>
        {(["dashboard","counter","sales","inventory","menu","payments","qr","settings"] as const).map(t=>(
          <button key={t} onClick={()=>setOwnerTab(t)} style={{textAlign:"left", padding:"11px 14px", borderRadius:10, border:"none", background:ownerTab===t?C.green:"transparent", color:ownerTab===t?"white":C.dark, fontWeight:600, cursor:"pointer"}}>{t==="dashboard"?"📊 Dashboard":t==="counter"?"🧾 Counter":t==="sales"?"📊 Sales Report":t==="inventory"?"📦 Inventory":t==="menu"?"🍽️ Menu":t==="payments"?"💳 Payments":t==="qr"?"📷 QR Code":"⚙️ Settings"}</button>
        ))}
        <button onClick={()=>setView("kitchen")} style={{textAlign:"left", padding:"11px 14px", borderRadius:10, border:"none", background:C.dark, color:"white", fontWeight:600, cursor:"pointer"}}>👨‍🍳 Kitchen View</button>
        <div style={{marginTop:"auto"}}><button onClick={()=>setLang(lang==="EN"?"UR":"EN")} style={{width:"100%", padding:10, background:"white", border:`1px solid ${C.border}`, borderRadius:10, cursor:"pointer"}}>{lang==="EN"?"Urdu / اردو":"English"}</button><button onClick={()=>setView("customer")} style={{width:"100%", padding:10, background:"white", border:`1px solid ${C.border}`, borderRadius:10, cursor:"pointer", marginTop:8}}>← Logout</button></div>
      </div>
      <div style={{flex:1, padding:24, maxWidth:1100}}>
        {newOrderAlert && <div style={{background:C.red, color:"white", padding:"12px 16px", borderRadius:12, fontWeight:700, marginBottom:14}}>🔔 NAYA ORDER AAYA HAI! Counter me dekho!</div>}
        <div style={{display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:18}}><h2 style={{margin:0, fontSize:24}}>{ownerTab==="dashboard"?"Dashboard - Owner + Counter":ownerTab==="counter"?"Counter - Bill + Paid":ownerTab==="sales"?"Sales Report":ownerTab==="inventory"?"Inventory":ownerTab==="menu"?"Menu":ownerTab==="payments"?"Payments":ownerTab==="qr"?"QR Codes":"Settings"}</h2><button onClick={()=>setShowSale(!showSale)} style={{padding:"8px 14px", borderRadius:20, border:`1px solid ${C.border}`, background:"white", cursor:"pointer"}}>{showSale?"🙈 Sale Chupao":"👁️ Sale Dekho"}</button></div>

        {ownerTab==="dashboard" && <div>
          <div style={{display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))", gap:14}}>
            <div style={card}><div style={{color:C.text2, fontSize:13}}>Aaj Ki Sale</div><div style={{fontSize:28, fontWeight:800, color:C.green}}>{showSale?`Rs. ${todaySale.toLocaleString()}`:"Rs. ••••••"}</div><div style={{fontSize:12, color:C.text2}}>Ankh dabao to dekho</div></div>
            <div style={card}><div style={{color:C.text2, fontSize:13}}>Total Sale</div><div style={{fontSize:28, fontWeight:800}}>{showSale?`Rs. ${totalSale.toLocaleString()}`:"Rs. ••••••"}</div></div>
            <div style={card}><div style={{color:C.text2, fontSize:13}}>Pending Orders</div><div style={{fontSize:28, fontWeight:800, color:C.red}}>{orders.filter(o=>!o.paid).length}</div></div>
            <div style={card}><div style={{color:C.text2, fontSize:13}}>Pending Paisa</div><div style={{fontSize:28, fontWeight:800, color:C.orange}}>{showSale?`Rs. ${orders.filter(o=>!o.paid).reduce((a,o)=>a+o.total,0)}`:"Rs. ••••••"}</div></div>
          </div>
          <div style={{...card, marginTop:16}}><h3 style={{marginTop:0}}>Recent Orders - Counter + Owner</h3>{orders.length===0?<p style={{color:C.text2}}>Abhi koi order nahi.</p>:orders.slice().reverse().map(o=>(<div key={o.id} style={{display:"flex", justifyContent:"space-between", padding:"12px 0", borderBottom:`1px solid ${C.grey}`, flexWrap:"wrap", gap:8}}><span><b>{o.dish}</b> x {o.qty} <span style={{fontSize:12, color:C.text2}}>• {o.table} • {o.pay} • {o.status} • {o.paid?"✅ Paid":"⏳ Pending"}</span></span><span style={{display:"flex", gap:8, alignItems:"center"}}><b>Rs. {o.total}</b><button onClick={()=>window.print()} style={{padding:"6px 10px", background:C.dark, color:"white", border:"none", borderRadius:8, cursor:"pointer"}}>Print</button>{!o.paid && <button onClick={()=>setOrders(orders.map(x=>x.id===o.id?{...x, paid:true}:x))} style={{padding:"6px 10px", background:C.green, color:"white", border:"none", borderRadius:8, cursor:"pointer"}}>Paid</button>}</span></div>))}</div>
        </div>}

        {ownerTab==="counter" && <div>
          <div style={{display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))", gap:12, marginBottom:16}}>
            <div style={card}><div style={{fontSize:13, color:C.text2}}>⏳ Pending</div><b style={{fontSize:28, color:C.red}}>{orders.filter(o=>!o.paid).length}</b></div>
            <div style={card}><div style={{fontSize:13, color:C.text2}}>✅ Paid</div><b style={{fontSize:28, color:C.green}}>{orders.filter(o=>o.paid).length}</b></div>
            <div style={card}><div style={{fontSize:13, color:C.text2}}>💰 Aaj Ki Sale</div><b style={{fontSize:28}}>{showSale?`Rs. ${todaySale.toLocaleString()}`:"Rs. ••••••"}</b></div>
          </div>
          {orders.length===0 ? <div style={card}><p style={{color:C.text2}}>Koi order nahi. Customer order karega to yahan aa jayega.</p></div> : <div style={{display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(300px,1fr))", gap:14}}>{orders.slice().reverse().map(o=>(
            <div key={o.id} style={{...card, borderTop:`4px solid ${o.paid?C.green:C.red}`}}>
              <div style={{display:"flex", justifyContent:"space-between"}}><span style={{background:o.paid?"#DCFCE7":"#FEE2E2", color:o.paid?"#166534":"#991B1B", padding:"5px 10px", borderRadius:20, fontSize:12, fontWeight:700}}>{o.paid?"✅ PAID":"⏳ PENDING"}</span><span style={{fontSize:12, color:C.text2}}>{o.time}</span></div>
              <div style={{margin:"12px 0", background:"#F9FAFB", padding:12, borderRadius:12, border:"1px dashed #D1D5DB"}}><div style={{textAlign:"center", fontWeight:800}}>🍛 {restName}</div><div style={{textAlign:"center", fontSize:11, color:C.text2}}>BILL • {o.table} • {o.date}</div><hr/><div style={{display:"flex", justifyContent:"space-between"}}><span>{o.dish} x {o.qty}</span><b>Rs. {o.total}</b></div><hr/><div style={{display:"flex", justifyContent:"space-between", fontWeight:800}}><span>Total</span><span>Rs. {o.total}</span></div><div style={{fontSize:12, color:C.text2, marginTop:6}}>Pay: {o.pay}</div></div>
              <div style={{display:"flex", gap:8}}><button onClick={()=>window.print()} style={{flex:1, padding:11, background:C.dark, color:"white", border:"none", borderRadius:10, fontWeight:700, cursor:"pointer"}}>🖨️ Print</button>{!o.paid ? <button onClick={()=>setOrders(orders.map(x=>x.id===o.id?{...x, paid:true}:x))} style={{flex:1, padding:11, background:C.green, color:"white", border:"none", borderRadius:10, fontWeight:700, cursor:"pointer"}}>✅ Paid Karo</button> : <button onClick={()=>setOrders(orders.map(x=>x.id===o.id?{...x, paid:false}:x))} style={{flex:1, padding:11, background:"white", border:`1px solid ${C.border}`, borderRadius:10, cursor:"pointer"}}>Undo</button>}</div>
            </div>
          ))}</div>}
        </div>}

        {ownerTab==="sales" && <div style={card}>
          <div style={{display:"flex", justifyContent:"space-between", flexWrap:"wrap", gap:10}}><h3 style={{margin:0}}>📊 Sales - Mukammal Report</h3><button onClick={()=>window.print()} style={{padding:"10px 16px", background:C.dark, color:"white", border:"none", borderRadius:10, cursor:"pointer", fontWeight:700}}>📄 PDF / Print Statement</button></div>
          <div style={{display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))", gap:14, margin:"16px 0"}}>
            <div style={{background:"#F0FDF4", padding:18, borderRadius:14}}><div style={{fontSize:13, color:C.text2}}>Aaj Ki Sale</div><div style={{fontSize:26, fontWeight:800, color:C.green}}>{showSale?`Rs. ${todaySale.toLocaleString()}`:"Rs. ••••••"}</div></div>
            <div style={{background:"#EFF6FF", padding:18, borderRadius:14}}><div style={{fontSize:13, color:C.text2}}>Total Sale - Shuru Se Ab Tak</div><div style={{fontSize:26, fontWeight:800}}>{showSale?`Rs. ${totalSale.toLocaleString()}`:"Rs. ••••••"}</div><div style={{fontSize:12, color:C.text2}}>Total Orders: {orders.length}</div></div>
            <div style={{background:"#FEF3C7", padding:18, borderRadius:14}}><div style={{fontSize:13, color:C.text2}}>Pichle 30 Din Ki Sale</div><div style={{fontSize:26, fontWeight:800}}>{showSale?`Rs. ${totalSale.toLocaleString()}`:"Rs. ••••••"}</div><div style={{fontSize:12, color:C.text2}}>Daily Average: Rs. {Math.round(totalSale/30).toLocaleString()}</div></div>
          </div>
          <div style={{display:"flex", gap:8, marginBottom:14, flexWrap:"wrap"}}>
            <button onClick={()=>setSaleFilter("All")} style={{padding:"8px 14px", borderRadius:20, border:`1px solid ${C.border}`, background:saleFilter==="All"?C.dark:"white", color:saleFilter==="All"?"white":C.dark, cursor:"pointer"}}>Sab Dekho</button>
            <button onClick={()=>setSaleFilter("Cash")} style={{padding:"8px 14px", borderRadius:20, border:`1px solid ${C.border}`, background:saleFilter==="Cash"?C.green:"white", color:saleFilter==="Cash"?"white":C.dark, cursor:"pointer"}}>Cash Wali</button>
            <button onClick={()=>setSaleFilter("Online")} style={{padding:"8px 14px", borderRadius:20, border:`1px solid ${C.border}`, background:saleFilter==="Online"?C.green:"white", color:saleFilter==="Online"?"white":C.dark, cursor:"pointer"}}>JazzCash / Easypaisa</button>
          </div>
          <h4>📅 Pichle 1 Mahine Ki Sale - List Wise</h4>
          <div style={{border:`1px solid ${C.border}`, borderRadius:12, overflow:"hidden"}}>
            <div style={{display:"grid", gridTemplateColumns:"1fr 1fr 1fr 1fr", padding:"12px 16px", background:"#F9FAFB", fontWeight:700, fontSize:13}}><span>Tareekh / Waqt</span><span>Dish</span><span>Payment</span><span style={{textAlign:"right"}}>Raqam</span></div>
            {orders.length===0 ? <p style={{padding:20, color:C.text2}}>Abhi koi sale nahi hui.</p> : orders.filter(o=>{ if(saleFilter==="Cash") return o.pay.includes("Cash"); if(saleFilter==="Online") return o.pay.includes("JazzCash")||o.pay.includes("Easypaisa"); return true; }).slice().reverse().map(o=>(
              <div key={o.id} style={{display:"grid", gridTemplateColumns:"1fr 1fr 1fr 1fr", padding:"12px 16px", borderTop:`1px solid ${C.grey}`, fontSize:13}}><span>{o.date} • {o.time} • {o.table}</span><span><b>{o.dish}</b> x {o.qty}</span><span>{o.pay}</span><span style={{textAlign:"right", fontWeight:700, color:C.green}}>Rs. {o.total}</span></div>
            ))}
          </div>
          <div style={{background:"#FFFBEB", padding:14, borderRadius:12, marginTop:16, fontSize:13}}>💡 <b>Statement kaise nikalni hai?</b> Upar <b>PDF / Print Statement</b> dabao → Print wali window khulegi → Wahan <b>Save as PDF</b> select karo → Poori 1 mahine ki list PDF ban jayegi.</div>
        </div>}

        {ownerTab==="inventory" && <div style={card}><h3 style={{marginTop:0}}>📦 Inventory + Barcode</h3><div style={{background:"#F0FDF4", padding:14, borderRadius:12, marginBottom:14}}><div style={{fontWeight:700, fontSize:13}}>📷 {T.scan}</div><div style={{display:"flex", gap:10, marginTop:10, flexWrap:"wrap"}}><input placeholder="Barcode - 123456" value={barcodeInput} onChange={e=>setBarcodeInput(e.target.value)} style={{...inputS, flex:1, minWidth:160}}/><button onClick={()=>setScanMode(true)} style={btnDark}>📷 Camera Scan</button><button onClick={handleBarcode} style={btnGreen}>Add / +1</button></div>{scanMode && <div style={{background:C.dark, color:"white", padding:16, borderRadius:12, marginTop:12, textAlign:"center"}}>📷 Camera...<br/><button onClick={()=>{setBarcodeInput("123456"); setScanMode(false);}} style={{...btnGreen, marginTop:10}}>Demo Scan - 123456</button></div>}</div>
          <div style={{display:"flex", gap:10, flexWrap:"wrap", marginBottom:14}}><input placeholder="Cheez ka Naam" value={newInv.name} onChange={e=>setNewInv({...newInv,name:e.target.value})} style={{...inputS, flex:1, minWidth:140}}/><input placeholder="Qty" value={newInv.qty} onChange={e=>setNewInv({...newInv,qty:e.target.value})} style={{...inputS, width:80}}/><select value={newInv.unit} onChange={e=>setNewInv({...newInv,unit:e.target.value})} style={inputS}><option>kg</option><option>litre</option><option>pcs</option><option>pack</option></select><input placeholder="Barcode" value={newInv.barcode} onChange={e=>setNewInv({...newInv,barcode:e.target.value})} style={{...inputS, width:120}}/><button onClick={()=>{ if(!newInv.name) return alert("Naam likho!"); setInventory([...inventory,{id:Date.now(), name:newInv.name, qty:Number(newInv.qty)||1, unit:newInv.unit, barcode:newInv.barcode||String(Date.now()).slice(-6)}]); setNewInv({name:"",qty:"",unit:"kg",barcode:""}); }} style={btnGreen}>+ Add</button></div>
          {inventory.map(it=>(<div key={it.id} style={{display:"flex", justifyContent:"space-between", alignItems:"center", padding:"12px 0", borderBottom:`1px solid ${C.grey}`}}><div><b>{it.name}</b><div style={{fontSize:12, color:C.text2}}>Barcode: {it.barcode}</div></div><div style={{display:"flex", gap:8, alignItems:"center"}}><button onClick={()=>setInventory(inventory.map(x=>x.id===it.id?{...x, qty:Math.max(0,x.qty-1)}:x))} style={{width:30, height:30, borderRadius:8, border:`1px solid ${C.border}`, background:"white", cursor:"pointer"}}>-</button><b>{it.qty} {it.unit}</b><button onClick={()=>setInventory(inventory.map(x=>x.id===it.id?{...x, qty:x.qty+1}:x))} style={{width:30, height:30, borderRadius:8, border:"none", background:C.green, color:"white", cursor:"pointer"}}>+</button><button onClick={()=>setInventory(inventory.filter(x=>x.id!==it.id))} style={{color:C.red, background:"none", border:"none", cursor:"pointer"}}>Delete</button></div></div>))}
        </div>}
        {ownerTab==="menu" && <div style={card}><h3 style={{marginTop:0}}>{T.addDish}</h3><div style={{display:"flex", gap:10, flexWrap:"wrap"}}><input placeholder="Dish ka Naam - Kabab" value={newDish.name} onChange={e=>setNewDish({...newDish,name:e.target.value})} style={{...inputS, flex:1, minWidth:140}}/><input placeholder="Price" value={newDish.price} onChange={e=>setNewDish({...newDish,price:e.target.value})} style={{...inputS, width:100}}/><input placeholder="Stock" value={newDish.stock} onChange={e=>setNewDish({...newDish,stock:e.target.value})} style={{...inputS, width:100}}/><button onClick={()=>{ if(!newDish.name||!newDish.price) return alert("Naam aur Price likho!"); setDishes([...dishes,{id:Date.now(), name:newDish.name, price:Number(newDish.price), stock:Number(newDish.stock)||10, cat:newDish.cat, img:"🍽️"}]); setNewDish({name:"",price:"",stock:"",cat:"BBQ"}); }} style={btnGreen}>+ Add Dish</button></div>{dishes.map(d=>(<div key={d.id} style={{display:"flex", justifyContent:"space-between", padding:"12px 0", borderBottom:`1px solid ${C.grey}`}}><span>{d.img} <b>{d.name}</b> - Rs. {d.price} - Stock: {d.stock}</span><button onClick={()=>setDishes(dishes.filter(x=>x.id!==d.id))} style={{color:C.red, background:"none", border:"none", cursor:"pointer"}}>Delete</button></div>))}</div>}
        {ownerTab==="payments" && <div style={card}><h3 style={{marginTop:0}}>💳 Payments - Auto Save</h3><label style={{fontSize:13, fontWeight:600}}>JazzCash</label><input value={payments.jazz} onChange={e=>setPayments({...payments,jazz:e.target.value})} style={{...input, margin:"6px 0 12px"}}/><label style={{fontSize:13, fontWeight:600}}>Easypaisa</label><input value={payments.easy} onChange={e=>setPayments({...payments,easy:e.target.value})} style={{...input, margin:"6px 0 12px"}}/><label style={{fontSize:13, fontWeight:600}}>Bank / IBAN</label><input value={payments.bank} onChange={e=>setPayments({...payments,bank:e.target.value})} style={{...input, margin:"6px 0 12px"}}/><label style={{fontSize:13, fontWeight:600}}>Bank Name</label><input value={payments.bankName} onChange={e=>setPayments({...payments,bankName:e.target.value})} style={{...input, margin:"6px 0 12px"}}/><div style={{background:"#DCFCE7", padding:12, borderRadius:10, fontSize:13, color:"#166534"}}>✅ Auto Save!</div></div>}
        {ownerTab==="qr" && <div style={card}><h3 style={{marginTop:0}}>📷 {T.table} - {ownerId}</h3><button onClick={()=>{ const n=tables.length+1; setTables([...tables,{id:Date.now(), name:"Table "+n, ownerId}]); }} style={{...btnGreen, marginBottom:14}}>+ Naya Table Add Karo</button><div style={{display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))", gap:14}}>{tables.map(t=>(<div key={t.id} style={{border:`1px solid ${C.border}`, borderRadius:16, padding:14, textAlign:"center"}}><img src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent("https://localhost:3000/restaurant?owner="+t.ownerId+"&table="+t.name)}`} alt={t.name} style={{width:130, height:130}}/><div style={{fontWeight:700}}>{t.name}</div><div style={{display:"flex", gap:6, justifyContent:"center", marginTop:8}}><button onClick={()=>window.print()} style={btnDark}>Print</button><button onClick={()=>setTables(tables.filter(x=>x.id!==t.id))} style={{padding:"8px 12px", background:"#FEE2E2", color:"#991B1B", border:"none", borderRadius:8, cursor:"pointer"}}>Delete</button></div></div>))}</div></div>}
        {ownerTab==="settings" && <div style={card}><h3 style={{marginTop:0}}>⚙️ Settings - Password</h3><label style={{fontSize:13, fontWeight:600}}>Mobile (Recovery)</label><input value={ownerPhone} onChange={e=>setOwnerPhone(e.target.value)} style={{...input, margin:"6px 0 12px"}}/><label style={{fontSize:13, fontWeight:600}}>Purana Password</label><input type="password" value={oldPassChange} onChange={e=>setOldPassChange(e.target.value)} style={{...input, margin:"6px 0 12px"}}/><label style={{fontSize:13, fontWeight:600}}>Naya Password</label><input type="password" value={newPassChange} onChange={e=>setNewPassChange(e.target.value)} placeholder="e.g. Biryani123" style={{...input, margin:"6px 0 12px"}}/><button onClick={()=>{ if(oldPassChange!==ownerPass) return alert("Purana ghalat!"); if(!newPassChange||newPassChange.length<4) return alert("4+ letters!"); setOwnerPass(newPassChange); alert("Ho gaya! Naya: "+newPassChange); setOldPassChange(""); setNewPassChange(""); }} style={{...btnGreen, width:"100%"}}>Password Change Karo ✅</button></div>}
      </div>
    </div>
  );

  // CUSTOMER
  return (
    <div style={{minHeight:"100vh", background:C.grey, fontFamily:"Inter, sans-serif", paddingBottom:100}}>
      <div style={{background:"white", padding:"12px 20px", display:"flex", justifyContent:"space-between", alignItems:"center", borderBottom:`1px solid ${C.border}`, position:"sticky", top:0, zIndex:10, flexWrap:"wrap", gap:8}}>
        <b style={{fontSize:19, display:"flex", alignItems:"center", gap:8}}><span style={{width:36, height:36, background:C.green, borderRadius:10, display:"flex", alignItems:"center", justifyContent:"center", color:"white"}}>🍛</span>{restName} <span style={{fontSize:11, background:"#DCFCE7", color:"#166534", padding:"4px 8px", borderRadius:20}}>{selectedTable}</span></b>
        <div style={{display:"flex", gap:8}}><button onClick={()=>setLang(lang==="EN"?"UR":"EN")} style={{padding:"8px 12px", borderRadius:20, border:`1px solid ${C.border}`, background:"white", cursor:"pointer"}}>{lang==="EN"?"Urdu":"English"}</button><button onClick={()=>setView("counter")} style={btnDark}>🧾 Counter</button><button onClick={()=>setView("kitchen")} style={btnDark}>👨‍🍳 Kitchen</button><button onClick={()=>setView("login")} style={btnGreen}>{T.login}</button></div>
      </div>
      <div style={{maxWidth:1000, margin:"0 auto", padding:20}}>
        <div style={{background:C.green, color:"white", padding:24, borderRadius:20, marginBottom:16}}><h1 style={{margin:0, fontSize:26}}>{T.title} 😋</h1><p style={{margin:"8px 0 0", opacity:0.9}}>{T.sub} • Owner ID: {ownerId}</p></div>
        <div style={{...card, padding:12, marginBottom:16, display:"flex", gap:8, alignItems:"center"}}><span style={{fontWeight:700, fontSize:13}}>📍 Table:</span><select value={selectedTable} onChange={e=>setSelectedTable(e.target.value)} style={inputS}><option>Counter / Walk-in</option>{tables.map(t=><option key={t.id}>{t.name}</option>)}</select></div>
        {lastBill && <div style={{...card, border:"2px dashed #16a34a"}}><div style={{textAlign:"center"}}><b style={{fontSize:18}}>🍛 {restName}</b><div style={{fontSize:12, color:C.text2}}>{T.bill} • {lastBill[0].table}</div><hr/></div>{lastBill.map((o,i)=>(<div key={i} style={{display:"flex", justifyContent:"space-between", padding:"6px 0"}}><span>{o.dish} x {o.qty}</span><b>Rs. {o.total}</b></div>))}<hr/><div style={{display:"flex", justifyContent:"space-between", fontWeight:800}}><span>Total</span><span>Rs. {lastBill.reduce((a,o)=>a+o.total,0)}</span></div><div style={{fontSize:12, color:C.text2, marginTop:8}}>Payment: {lastBill[0].pay} • Kitchen: {lastBill[0].status} • Counter pe bhi bill gaya hai ✅</div><button onClick={()=>window.print()} style={{...btnDark, width:"100%", marginTop:12}}>🖨️ {T.print}</button><button onClick={()=>setLastBill(null)} style={{width:"100%", padding:8, background:"transparent", border:"none", color:C.text2, cursor:"pointer"}}>Close</button></div>}
        <div style={{display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(240px,1fr))", gap:16}}>{dishes.map(d=>(
          <div key={d.id} style={{...card, padding:0, overflow:"hidden"}}>
            <div style={{background:"#F0FDF4", fontSize:56, textAlign:"center", padding:20}}>{d.img}</div>
            <div style={{padding:16}}><div style={{display:"flex", justifyContent:"space-between"}}><b>{d.name}</b><b style={{color:C.green}}>Rs. {d.price}</b></div><div style={{fontSize:12, color:C.text2, margin:"6px 0"}}>{d.cat} • {d.stock} available {d.stock<=5&&"⚠️ Kam"}</div><button onClick={()=>addToCart(d)} disabled={d.stock<=0} style={{width:"100%", padding:11, background:d.stock<=0?"#E5E7EB":C.green, color:d.stock<=0?"#9CA3AF":"white", border:"none", borderRadius:10, fontWeight:700, cursor:"pointer"}}>{d.stock<=0?"Sold Out":"+ "+T.add}</button></div>
          </div>
        ))}</div>
      </div>
      {cart.length>0 && !showPay && <div style={{position:"fixed", bottom:0, left:0, right:0, background:C.green, color:"white", padding:"14px 20px", display:"flex", justifyContent:"space-between", alignItems:"center"}}><b>🛒 {cart.reduce((a,c)=>a+c.qty,0)} items • Rs. {cartTotal} • {selectedTable}</b><button onClick={()=>setShowPay(true)} style={{padding:"10px 22px", background:"white", color:C.green, border:"none", borderRadius:20, fontWeight:800, cursor:"pointer"}}>{T.checkout} →</button></div>}
      {showPay && <div style={{position:"fixed", inset:0, background:"rgba(0,0,0,0.5)", display:"flex", alignItems:"flex-end", justifyContent:"center", zIndex:50}}><div style={{background:"white", width:"100%", maxWidth:500, borderRadius:"20px 20px 0 0", padding:22}}>
        <h3 style={{marginTop:0}}>{T.payTitle}</h3>
        {cart.map(c=>(<div key={c.dish.id} style={{display:"flex", justifyContent:"space-between", padding:"6px 0"}}><span>{c.dish.name} x {c.qty}</span><b>Rs. {c.dish.price*c.qty}</b></div>))}
        <div style={{display:"flex", justifyContent:"space-between", fontWeight:800, padding:"10px 0", borderTop:"1px solid #eee"}}><span>Total</span><span>Rs. {cartTotal}</span></div>
        {["Cash at Counter","JazzCash - "+payments.jazz,"Easypaisa - "+payments.easy,"Card Machine - Swipe on Device","Bank Transfer - "+payments.bank].map(m=>(
          <label key={m} style={{display:"block", padding:12, border:payMethod===m?`2px solid ${C.green}`:`1px solid ${C.border}`, borderRadius:12, marginBottom:8, cursor:"pointer", fontSize:14}}><input type="radio" checked={payMethod===m} onChange={()=>setPayMethod(m)} style={{marginRight:8}}/> {m}</label>
        ))}
        <button onClick={placeOrder} style={{...btnGreen, width:"100%", marginTop:8}}>{T.confirm} - Rs. {cartTotal} • Counter + Kitchen ko jayega</button>
        <button onClick={()=>setShowPay(false)} style={{width:"100%", padding:10, background:"transparent", border:"none", color:C.text2, cursor:"pointer"}}>Cancel</button>
      </div></div>}
    </div>
  );
}