import { useState } from "react";
import { sendQuery } from "../services/api";

export default function ChatBox({ setResult, setLoading }) {
  const [query, setQuery] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const suggestions = [
    "show monthly sales trend",
    "top 5 products",
    "which region has highest sales",
    "average sales",
    "sales > 100",
    "group by region",
  ];

  // ===============================
  //   HANDLE QUERY WITH DELAY
  // ===============================
  const handleSubmit = async (customQuery) => {
    const finalQuery = customQuery || query;

    if (!finalQuery.trim() || isTyping) return;

    try {
      setLoading && setLoading(true);
      setIsTyping(true);

      // 🔥 CALL BACKEND
      const res = await sendQuery(finalQuery);

      // 🔥 ADD AI DELAY (10 sec)
      await new Promise((resolve) => setTimeout(resolve, 5000));

      // PROCESS RESPONSE
      if (res) {
        if (res.status === "ERROR") {
          setResult({
            status: "ERROR",
            message: res.message || "Something went wrong",
            data: [],
            insight: "",
          });
        } else {
          setResult({
            status: "SUCCESS",
            data: res.data || [],
            insight:
              res.insight ||
              "🤖 AI couldn't generate insight. Showing fallback result.",
            message: "",
          });
        }
      }

      setQuery("");

    } catch (error) {
      console.error("❌ Query Error:", error);

      setResult({
        status: "ERROR",
        message: "Failed to connect to server",
        data: [],
        insight: "",
      });

    } finally {
      setLoading && setLoading(false);
      setIsTyping(false);
    }
  };

  // ===============================
  //  ENTER SUPPORT
  // ===============================
  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSubmit();
  };

  return (
    <div style={container}>

      {/* 🔍 SEARCH BAR */}
      <div style={inputWrapper}>
        <input
          type="text"
          placeholder="Ask AI: trends, top products, region, average..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={isTyping}
          style={inputStyle}
        />

        <button
          onClick={() => handleSubmit()}
          disabled={isTyping}
          style={{
            ...sendBtn,
            opacity: isTyping ? 0.6 : 1,
            cursor: isTyping ? "not-allowed" : "pointer",
          }}
        >
          {isTyping ? "..." : "➤"}
        </button>
      </div>

      {/* 💡 SUGGESTIONS */}
      <div style={chipsContainer}>
        {suggestions.map((item, index) => (
          <div
            key={index}
            style={chip}
            onClick={() => handleSubmit(item)}
          >
            {item}
          </div>
        ))}
      </div>

      {/*  AI LOADING */}
      {isTyping && (
        <div style={typingBox}>
          <span style={dot}></span>
          <span style={dot}></span>
          <span style={dot}></span>

          <span style={{ marginLeft: "8px" }}>
            🤖 AI is analyzing your data...
          </span>
        </div>
      )}
    </div>
  );
}

/*  STYLES */

const container = {
  display: "flex",
  flexDirection: "column",
  gap: "14px",
};

const inputWrapper = {
  display: "flex",
  alignItems: "center",
  background: "#ffffff",
  border: "1px solid #e5e7eb",
  borderRadius: "40px",
  padding: "8px 14px",
  boxShadow: "0 4px 14px rgba(0,0,0,0.08)",
};

const inputStyle = {
  flex: 1,
  border: "none",
  outline: "none",
  padding: "10px",
  fontSize: "14px",
  color: "#111827",
  background: "transparent",
};

const sendBtn = {
  background: "#000000",
  color: "#ffffff",
  border: "none",
  borderRadius: "50%",
  width: "40px",
  height: "40px",
  fontSize: "16px",
};

const chipsContainer = {
  display: "flex",
  flexWrap: "wrap",
  gap: "10px",
};

const chip = {
  background: "#f9fafb",
  color: "#111827",
  padding: "6px 12px",
  borderRadius: "18px",
  fontSize: "12px",
  cursor: "pointer",
  border: "1px solid #e5e7eb",
};

const typingBox = {
  display: "flex",
  alignItems: "center",
  background: "#f9fafb",
  padding: "10px",
  borderRadius: "10px",
  fontSize: "13px",
  color: "#6b7280",
};

const dot = {
  width: "6px",
  height: "6px",
  borderRadius: "50%",
  background: "#000",
  margin: "0 2px",
};