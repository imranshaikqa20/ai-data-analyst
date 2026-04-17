import { useState } from "react";
import Upload from "../components/Upload";
import ChatBox from "../components/ChatBox";
import ChartView from "../components/ChartView";
import DataTable from "../components/DataTable";

export default function Dashboard() {
  const [result, setResult] = useState({
    data: [],
    insight: "",
    status: "",
    message: "",
  });

  const [isUploaded, setIsUploaded] = useState(false);
  const [activeTab, setActiveTab] = useState("chart"); // 🔥 TAB STATE
  const [loading, setLoading] = useState(false);

  // ===============================
  //  HANDLE RESPONSE
  // ===============================
  const handleResponse = (res) => {
    if (!res) return;

    if (res.status === "ERROR") {
      setResult({
        data: [],
        insight: "",
        status: "ERROR",
        message: res.message || "Something went wrong",
      });
      return;
    }

    setResult({
      data: res.data || [],
      insight: res.insight || "📊 Data processed successfully.",
      status: "SUCCESS",
      message: "",
    });

    setActiveTab("chart"); // reset to chart
  };

  // ===============================
  //  KPI CALCULATION
  // ===============================
  const getKPIs = () => {
    if (!result?.data || result.data.length === 0) return null;

    const keys = Object.keys(result.data[0]);

    const numericKey =
      keys.find((k) => k.toLowerCase().includes("sales")) ||
      keys.find((k) => !isNaN(parseFloat(result.data[0][k])));

    if (!numericKey) return null;

    const values = result.data.map((row) =>
      Number(row[numericKey] || 0)
    );

    const total = values.reduce((a, b) => a + b, 0);
    const avg = (total / values.length || 0).toFixed(2);
    const max = Math.max(...values);
    const min = Math.min(...values);

    return { total, avg, max, min };
  };

  const kpi = getKPIs();

  return (
    <div style={page}>
      <div style={container}>

        {/* UPLOAD */}
        <div style={card}>
          <Upload onUploadSuccess={() => setIsUploaded(true)} />
        </div>

        {/* CHAT */}
        {isUploaded && (
          <div style={card}>
            <h3 style={sectionTitle}>💬 Ask AI</h3>
            <ChatBox
              setResult={handleResponse}
              setLoading={setLoading}
            />
          </div>
        )}

        {/* ERROR */}
        {result.status === "ERROR" && (
          <div style={errorBox}>
            ❌ {result.message}
          </div>
        )}

        {/* LOADING */}
        {loading && (
          <div style={loaderWrapper}>
            <div style={spinner}></div>
            <p>🤖 AI analyzing data...</p>
          </div>
        )}

        {/* RESULTS */}
        {!loading && result?.data?.length > 0 && result.status !== "ERROR" && (
          <div>

            {/* KPI */}
            {kpi && (
              <div style={kpiGrid}>
                <KpiCard title="Total" value={kpi.total} />
                <KpiCard title="Average" value={kpi.avg} />
                <KpiCard title="Max" value={kpi.max} />
                <KpiCard title="Min" value={kpi.min} />
              </div>
            )}

            {/*  TAB SWITCH */}
            <div style={card}>
              <div style={tabWrapper}>
                <button
                  onClick={() => setActiveTab("chart")}
                  style={{
                    ...tabBtn,
                    ...(activeTab === "chart" ? activeTabBtn : {}),
                  }}
                >
                  📈 Chart
                </button>

                <button
                  onClick={() => setActiveTab("table")}
                  style={{
                    ...tabBtn,
                    ...(activeTab === "table" ? activeTabBtn : {}),
                  }}
                >
                  📋 Table
                </button>

                <button
                  onClick={() => setActiveTab("insight")}
                  style={{
                    ...tabBtn,
                    ...(activeTab === "insight" ? activeTabBtn : {}),
                  }}
                >
                  💡 Insight
                </button>
              </div>

              {/*  TAB CONTENT */}
              <div style={{ marginTop: "20px" }}>

                {activeTab === "chart" && (
                  <ChartView data={result.data} />
                )}

                {activeTab === "table" && (
                  <DataTable data={result.data} />
                )}

                {activeTab === "insight" && (
                  <div style={insightCard}>
                    <h3 style={sectionTitle}>💡 AI Insight</h3>

                    <div style={{ whiteSpace: "pre-line" }}>
                      {result.insight
                        .split("\n")
                        .filter((line) => line.trim() !== "")
                        .map((line, i) => (
                          <div key={i} style={insightLine}>
                            {line.startsWith("•")
                              ? "🔹 " + line.replace("•", "")
                              : line}
                          </div>
                        ))}
                    </div>
                  </div>
                )}

              </div>
            </div>

          </div>
        )}
      </div>
    </div>
  );
}

// ===============================
// KPI CARD
// ===============================
function KpiCard({ title, value }) {
  return (
    <div style={kpiCard}>
      <p style={kpiTitle}>{title}</p>
      <h3 style={kpiValue}>{value}</h3>
    </div>
  );
}

// ===============================
//  STYLES
// ===============================

const page = {
  minHeight: "100vh",
  background: "#f8fafc",
  padding: "30px 15px",
};

const container = {
  maxWidth: "900px",
  margin: "0 auto",
};

const card = {
  background: "#fff",
  padding: "20px",
  borderRadius: "14px",
  marginBottom: "20px",
  boxShadow: "0 6px 20px rgba(0,0,0,0.06)",
};

const sectionTitle = {
  marginBottom: "10px",
};

const tabWrapper = {
  display: "flex",
  gap: "10px",
};

const tabBtn = {
  padding: "8px 16px",
  borderRadius: "20px",
  border: "1px solid #e5e7eb",
  background: "#f3f4f6",
  cursor: "pointer",
};

const activeTabBtn = {
  background: "#000",
  color: "#fff",
  border: "none",
};

const kpiGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
  gap: "12px",
  marginBottom: "15px",
};

const kpiCard = {
  padding: "12px",
  borderRadius: "10px",
  textAlign: "center",
  background: "#fff",
};

const kpiTitle = {
  fontSize: "12px",
  color: "#6b7280",
};

const kpiValue = {
  margin: 0,
  fontSize: "18px",
  fontWeight: "600",
};

const insightCard = {
  background: "#f9fafb",
  padding: "16px",
  borderRadius: "10px",
  borderLeft: "4px solid #000",
};

const insightLine = {
  marginBottom: "6px",
};

const errorBox = {
  background: "#fee2e2",
  padding: "10px",
  borderRadius: "8px",
};

const loaderWrapper = {
  textAlign: "center",
  padding: "30px",
};

const spinner = {
  width: "40px",
  height: "40px",
  border: "4px solid #e5e7eb",
  borderTop: "4px solid #000000",
  borderRadius: "50%",
  animation: "spin 1s linear infinite",
  margin: "0 auto",
};