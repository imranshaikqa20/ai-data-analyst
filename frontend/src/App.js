import React, { useState } from "react";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Register from "./pages/Register";

function App() {
  const [user, setUser] = useState(localStorage.getItem("user"));
  const [isRegister, setIsRegister] = useState(false);

  // LOGIN
  const handleLogin = () => {
    const loggedUser = localStorage.getItem("user");
    setUser(loggedUser);
  };

  // LOGOUT
  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    setIsRegister(false);
  };

  return (
    <div style={page}>

      {/* ✅ SHOW HEADER ONLY AFTER LOGIN */}
      {user && (
        <header style={header}>
          🤖 AI Data Analyst Dashboard

          <div style={userSection}>
            👤 {user}

            <button onClick={handleLogout} style={logoutBtn}>
              Logout
            </button>
          </div>
        </header>
      )}

      {/* 🔥 MAIN */}
      <main style={main}>
        {!user ? (
          isRegister ? (
            <>
              <Register onSwitchToLogin={() => setIsRegister(false)} />

              <p style={switchText} onClick={() => setIsRegister(false)}>
                Already have account? <strong>Login</strong>
              </p>
            </>
          ) : (
            <>
              <Login onLogin={handleLogin} />

              <p style={switchText} onClick={() => setIsRegister(true)}>
                New user? <strong>Register</strong>
              </p>
            </>
          )
        ) : (
          <Dashboard />
        )}
      </main>

      {/* 🔥 FOOTER */}
      <footer style={footer}>
        © 2026 AI Data Analyst | Built with React + Spring Boot
      </footer>
    </div>
  );
}

export default App;

/*  STYLES */

const page = {
  fontFamily: "Arial, sans-serif",
  backgroundColor: "#f4f6f9",
  minHeight: "100vh",
};

const header = {
  background: "#000",
  color: "#fff",
  padding: "16px",
  textAlign: "center",
  fontSize: "20px",
  fontWeight: "bold",
  position: "relative",
};

const userSection = {
  position: "absolute",
  right: "20px",
  top: "50%",
  transform: "translateY(-50%)",
  display: "flex",
  alignItems: "center",
  gap: "10px",
};

const logoutBtn = {
  background: "#fff",
  color: "#000",
  border: "none",
  padding: "6px 12px",
  borderRadius: "6px",
  cursor: "pointer",
};

const main = {
  padding: "25px",
  maxWidth: "1100px",
  margin: "0 auto",
};

const footer = {
  textAlign: "center",
  padding: "12px",
  fontSize: "14px",
  color: "#666",
};

const switchText = {
  textAlign: "center",
  marginTop: "10px",
  cursor: "pointer",
  color: "#000",
  fontSize: "14px",
};