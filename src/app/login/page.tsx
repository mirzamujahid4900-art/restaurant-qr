"use client";
import { useState } from "react";
import { supabase } from "../lip/supabaseclient";

export default function Login() {
  const [loginId, setLoginId] = useState("");
  const [password, setPassword] = useState("");

  const doLogin = async () => {
    const { data, error } = await supabase.from("restaurants")
      .select("*")
      .eq("login_id", loginId)
      .eq("login_password", password)
      .single();
    if (error || !data) alert("ID ya Password ghalat hai bhai");
    else {
      localStorage.setItem("restaurant", JSON.stringify(data));
      alert("Login ho gaya! " + data.name);
      window.location.href = "/dashboard";
    }
  };

  return (
    <div style={{ padding: 20, maxWidth: 400, margin: "auto" }}>
      <h1>Restaurant Login</h1>
      <input placeholder="Login ID" value={loginId} onChange={e => setLoginId(e.target.value)} style={{ display: "block", width: "100%", padding: 10, marginBottom: 10 }} />
      <input placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} style={{ display: "block", width: "100%", padding: 10, marginBottom: 10 }} />
      <button onClick={doLogin} style={{ padding: "12px 20px", background: "black", color: "white", width: "100%" }}>Login</button>
    </div>
  );
}