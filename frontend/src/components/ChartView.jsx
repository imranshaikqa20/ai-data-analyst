import { useState, useRef } from "react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

export default function ChartView({ data }) {
  const [chartType, setChartType] = useState("bar");
  const chartRef = useRef();

  if (!Array.isArray(data) || data.length === 0) {
    return <div style={card}>No data</div>;
  }

  const keys = Object.keys(data[0]);

  const numericKey =
    keys.find((k) => k.toLowerCase().includes("sales")) ||
    keys.find((k) => !isNaN(parseFloat(data[0][k])));

  const xKey = keys.find((k) => k !== numericKey) || keys[0];

  const formattedData = data.map((item) => ({
    ...item,
    [numericKey]: Number(item[numericKey]),
  }));

  const COLORS = [
    "#6366f1", "#22c55e", "#f59e0b", "#ef4444",
    "#06b6d4", "#8b5cf6", "#10b981", "#f97316",
    "#ec4899", "#14b8a6", "#eab308", "#3b82f6"
  ];

  // ===============================
  //  DOWNLOAD PDF
  // ===============================
  const downloadChart = async () => {
    const canvas = await html2canvas(chartRef.current);
    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("landscape"); // better for charts

    // Title
    pdf.setFontSize(14);
    pdf.text("Analytics Chart Report", 14, 15);

    // Fit image inside PDF
    const imgWidth = 260;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    pdf.addImage(imgData, "PNG", 10, 25, imgWidth, imgHeight);

    pdf.save("chart.pdf");
  };

  return (
    <div style={card}>
      <div style={header}>
        <h3 style={{ margin: 0 }}>📊 Analytics Chart</h3>

        <div style={controls}>
          <div style={toggleWrapper}>
            {["bar", "line", "pie"].map((type) => (
              <button
                key={type}
                onClick={() => setChartType(type)}
                style={{
                  ...btn,
                  ...(chartType === type ? activeBtn : {}),
                }}
              >
                {type}
              </button>
            ))}
          </div>

          {/* PDF DOWNLOAD BUTTON */}
          <button onClick={downloadChart} style={exportBtn}>
            ⬇
          </button>
        </div>
      </div>

      <div ref={chartRef}>
        <ResponsiveContainer width="100%" height={350}>

          {chartType === "bar" && (
            <BarChart data={formattedData}>
              <CartesianGrid stroke="#eee" />
              <XAxis dataKey={xKey} />
              <YAxis />
              <Tooltip />
              <Bar dataKey={numericKey} fill="#000" />
            </BarChart>
          )}

          {chartType === "line" && (
            <LineChart data={formattedData}>
              <CartesianGrid stroke="#eee" />
              <XAxis dataKey={xKey} />
              <YAxis />
              <Tooltip />
              <Line dataKey={numericKey} stroke="#000" />
            </LineChart>
          )}

          {chartType === "pie" && (
            <PieChart>
              <Tooltip />
              <Pie
                data={formattedData}
                dataKey={numericKey}
                nameKey={xKey}
                outerRadius={120}
                innerRadius={40}
                paddingAngle={3}
                label
              >
                {formattedData.map((entry, index) => (
                  <Cell
                    key={index}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
            </PieChart>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  );
}

/*  UI  */

const card = {
  background: "#fff",
  padding: "18px",
  borderRadius: "12px",
  boxShadow: "0 4px 14px rgba(0,0,0,0.08)",
};

const header = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: "10px",
};

const controls = {
  display: "flex",
  alignItems: "center",
  gap: "6px",
};

const toggleWrapper = {
  display: "flex",
  background: "#f3f4f6",
  borderRadius: "8px",
  padding: "3px",
};

const btn = {
  padding: "4px 10px",
  fontSize: "11px",
  borderRadius: "6px",
  border: "none",
  background: "transparent",
  cursor: "pointer",
  textTransform: "lowercase",
};

const activeBtn = {
  background: "#000",
  color: "#fff",
};

const exportBtn = {
  padding: "4px 8px",
  fontSize: "11px",
  background: "#000",
  color: "#fff",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
};