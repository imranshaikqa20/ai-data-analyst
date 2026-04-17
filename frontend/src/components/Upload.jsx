import { uploadFile } from "../services/api";
import { useState } from "react";

export default function Upload({ onUploadSuccess }) {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [hover, setHover] = useState(false);

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    if (selected && selected.name.endsWith(".csv")) {
      setFile(selected);
    } else {
      alert("Please select a valid CSV file");
    }
  };

  const handleUpload = async () => {
    try {
      if (!file) {
        alert("Please select a file");
        return;
      }

      setLoading(true);
      const res = await uploadFile(file);

      alert(res?.message || "✅ File uploaded successfully");

      onUploadSuccess && onUploadSuccess();
      setFile(null);
    } catch (err) {
      alert(err.message || "❌ Upload failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={container}>

      {/*  UPLOAD BOX */}
      <label
        style={{
          ...fileBox,
          border: hover
            ? "2px dashed #6366f1"
            : "2px dashed #334155",
          boxShadow: hover
            ? "0 0 20px rgba(99,102,241,0.4)"
            : "none",
          transform: hover ? "scale(1.02)" : "scale(1)",
        }}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      >
        <input
          type="file"
          accept=".csv"
          onChange={handleFileChange}
          style={{ display: "none" }}
        />

        <div style={{ textAlign: "center" }}>
          <div style={icon}>📊</div>

          <p style={title}>
            {file ? file.name : "Upload your CSV file"}
          </p>

          <span style={subtitle}>
            Drag & drop or click to browse
          </span>
        </div>
      </label>

      {/*  FILE PREVIEW */}
      {file && (
        <div style={fileCard}>
          <div>
            <strong style={fileName}>📄 {file.name}</strong>
            <p style={fileSub}>Ready to upload</p>
          </div>

          <button onClick={() => setFile(null)} style={removeBtn}>
            ✖
          </button>
        </div>
      )}

      {/*  ACTION BUTTONS */}
      <div style={actionRow}>
        <button
          onClick={handleUpload}
          disabled={!file || loading}
          style={{
            ...primaryBtn,
            opacity: loading ? 0.6 : 1,
          }}
        >
          {loading ? "Uploading..." : "🚀 Upload"}
        </button>

        {file && (
          <button onClick={() => setFile(null)} style={ghostBtn}>
            Clear
          </button>
        )}
      </div>
    </div>
  );
}

/*  STYLES */

const container = {
  display: "flex",
  flexDirection: "column",
  gap: "18px",
};

const fileBox = {
  borderRadius: "18px",
  padding: "35px",
  cursor: "pointer",
  transition: "all 0.25s ease",
  backdropFilter: "blur(14px)",
  background: "linear-gradient(145deg, #0f172a, #020617)",
  color: "#e2e8f0",
  textAlign: "center",
};

const icon = {
  fontSize: "40px",
  marginBottom: "10px",
};

const title = {
  margin: "10px 0",
  fontWeight: "600",
  fontSize: "16px",
  color: "#ffffff",
};

const subtitle = {
  fontSize: "12px",
  color: "#94a3b8",
};

const fileCard = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "14px 16px",
  borderRadius: "12px",
  background: "linear-gradient(135deg, #1e293b, #020617)",
  border: "1px solid #334155",
  boxShadow: "0 4px 12px rgba(0,0,0,0.4)",
};

const fileName = {
  color: "#e2e8f0",
  fontSize: "14px",
};

const fileSub = {
  fontSize: "12px",
  color: "#94a3b8",
  margin: 0,
};

const removeBtn = {
  background: "transparent",
  border: "none",
  cursor: "pointer",
  color: "#ef4444",
  fontSize: "16px",
};

const actionRow = {
  display: "flex",
  gap: "12px",
};

const primaryBtn = {
  padding: "10px 20px",
  background: "linear-gradient(135deg, #6366f1, #4f46e5)",
  color: "#fff",
  border: "none",
  borderRadius: "10px",
  cursor: "pointer",
  fontWeight: "600",
  boxShadow: "0 6px 16px rgba(99,102,241,0.5)",
  transition: "0.2s",
};

const ghostBtn = {
  padding: "10px 20px",
  background: "#020617",
  border: "1px solid #334155",
  borderRadius: "10px",
  cursor: "pointer",
  color: "#cbd5f5",
  transition: "0.2s",
};