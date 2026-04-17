import { useState } from "react";
import axios from "axios";

export default function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const res = await axios.post("http://localhost:8080/auth/login", {
        username,
        password,
      });

      if (res.data === "SUCCESS") {
        localStorage.setItem("user", username);
        onLogin();
      } else {
        alert("Invalid credentials");
      }
    } catch {
      alert("Server error");
    }
  };

  return (
    <div style={card}>
      <h2>Login</h2>

      <input
        style={input}
        placeholder="Username"
        onChange={(e) => setUsername(e.target.value)}
      />

      <input
        style={input}
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button style={btn} onClick={handleLogin}>
        Login
      </button>
    </div>
  );
}

/* 🎨 STYLES */

const card = {
  background: "#fff",
  padding: "30px",
  borderRadius: "12px",
  maxWidth: "350px",
  margin: "80px auto",
  boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
  textAlign: "center",
};

const input = {
  width: "100%",
  padding: "10px",
  margin: "10px 0",
  borderRadius: "8px",
  border: "1px solid #ddd",
};

const btn = {
  width: "100%",
  padding: "10px",
  background: "#000",
  color: "#fff",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
};