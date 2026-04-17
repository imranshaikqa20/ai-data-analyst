import { useState, useMemo } from "react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable"; // ✅ FIXED IMPORT

export default function DataTable({ data }) {
  const [search, setSearch] = useState("");

  const safeData = Array.isArray(data) ? data : [];

  const columns = useMemo(() => {
    if (!safeData.length) return [];
    return Array.from(
      new Set(safeData.flatMap((row) => Object.keys(row || {})))
    );
  }, [safeData]);

  const filteredData = useMemo(() => {
    if (!search.trim()) return safeData;

    return safeData.filter((row) =>
      Object.values(row || {}).some((val) =>
        String(val || "")
          .toLowerCase()
          .includes(search.toLowerCase())
      )
    );
  }, [safeData, search]);

  // ===============================
  //  DOWNLOAD PDF (FIXED)
  // ===============================
  const downloadPDF = () => {
    if (!filteredData.length) return;

    const doc = new jsPDF();

    // Title
    doc.setFontSize(14);
    doc.text("Data Table Report", 14, 15);

    // Columns
    const tableColumn = ["#", ...columns.map((col) => formatHeader(col))];

    // Rows
    const tableRows = filteredData.map((row, index) => [
      index + 1,
      ...columns.map((col) => row[col] ?? "-"),
    ]);

    //  CORRECT METHOD
    autoTable(doc, {
      startY: 20,
      head: [tableColumn],
      body: tableRows,
      styles: { fontSize: 10 },
      headStyles: { fillColor: [0, 0, 0] },
    });

    doc.save("data.pdf");
  };

  if (!safeData.length) {
    return (
      <div style={card}>
        <h3 style={title}>📋 Data Table</h3>
        <p style={emptyText}>No data available</p>
      </div>
    );
  }

  return (
    <div style={card}>
      {/* HEADER */}
      <div style={header}>
        <h3 style={title}>📋 Data Table</h3>

        <div style={rightControls}>
          <input
            type="text"
            placeholder="🔍 Search data..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={searchBox}
          />

          {/*  PDF BUTTON */}
          <button style={downloadBtn} onClick={downloadPDF}>
            ⬇
          </button>
        </div>
      </div>

      {/* COUNT */}
      <p style={countText}>
        Showing <b>{filteredData.length}</b> of{" "}
        <b>{safeData.length}</b> records
      </p>

      {/* TABLE */}
      <div style={tableWrapper}>
        <table style={table}>
          <thead style={thead}>
            <tr>
              <th style={th}>#</th>
              {columns.map((key) => (
                <th key={key} style={th}>
                  {formatHeader(key)}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {filteredData.map((row, i) => (
              <tr
                key={i}
                style={i % 2 === 0 ? rowEven : rowOdd}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.background = "#f3f4f6")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.background =
                    i % 2 === 0 ? "#ffffff" : "#f9fafb")
                }
              >
                <td style={indexCell}>{i + 1}</td>

                {columns.map((col, j) => (
                  <td key={j} style={cell}>
                    {formatValue(row[col])}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredData.length === 0 && (
        <p style={emptyText}>⚠️ No matching records</p>
      )}
    </div>
  );
}

/* HELPERS */

function formatHeader(text) {
  if (!text) return "";
  return text
    .replace(/_/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function formatValue(val) {
  if (val === null || val === undefined || val === "") return "-";

  const num = Number(val);
  if (!isNaN(num) && val !== "") {
    return num.toLocaleString();
  }

  return String(val);
}

/* UI */

const card = {
  background: "#ffffff",
  padding: "24px",
  borderRadius: "16px",
  boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
  marginTop: "20px",
  border: "1px solid #f1f5f9",
};

const header = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: "14px",
};

const rightControls = {
  display: "flex",
  alignItems: "center",
  gap: "8px",
};

const title = {
  margin: 0,
  fontSize: "18px",
  fontWeight: "600",
  color: "#111827",
};

const searchBox = {
  padding: "9px 14px",
  borderRadius: "10px",
  border: "1px solid #e5e7eb",
  fontSize: "13px",
  outline: "none",
  background: "#f9fafb",
  color: "#111827",
};

const downloadBtn = {
  width: "32px",
  height: "32px",
  borderRadius: "8px",
  border: "none",
  background: "#000",
  color: "#fff",
  cursor: "pointer",
  fontSize: "14px",
};

const countText = {
  fontSize: "13px",
  color: "#6b7280",
  marginBottom: "12px",
};

const tableWrapper = {
  overflowX: "auto",
  borderRadius: "12px",
};

const table = {
  width: "100%",
  borderCollapse: "collapse",
  fontSize: "14px",
};

const thead = {
  background: "#f9fafb",
  position: "sticky",
  top: 0,
  zIndex: 1,
};

const th = {
  padding: "12px",
  textAlign: "left",
  fontWeight: "600",
  color: "#374151",
  borderBottom: "1px solid #e5e7eb",
};

const cell = {
  padding: "12px",
  borderBottom: "1px solid #f1f5f9",
  color: "#111827",
};

const indexCell = {
  ...cell,
  fontWeight: "600",
  color: "#6b7280",
};

const rowEven = {
  background: "#ffffff",
  transition: "0.2s",
};

const rowOdd = {
  background: "#f9fafb",
  transition: "0.2s",
};

const emptyText = {
  textAlign: "center",
  color: "#9ca3af",
  marginTop: "12px",
};