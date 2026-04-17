import { useState } from "react";

export default function useData() {
  const [data, setData] = useState([]);
  const [insight, setInsight] = useState("");
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // ===============================
  //  SET SUCCESS DATA
  // ===============================
  const setSuccess = (res) => {
    setData(res.data || []);
    setInsight(
      res.insight ||
      "🤖 AI couldn't generate insight. Showing fallback result."
    );
    setStatus("SUCCESS");
    setError("");
  };

  // ===============================
  //  SET ERROR
  // ===============================
  const setFailure = (message) => {
    setStatus("ERROR");
    setError(message || "Something went wrong");
    setData([]);
    setInsight("");
  };

  // ===============================
  // RESET DATA
  // ===============================
  const reset = () => {
    setData([]);
    setInsight("");
    setStatus("");
    setError("");
    setLoading(false);
  };

  return {
    data,
    insight,
    status,
    error,
    loading,

    setData,
    setInsight,
    setStatus,
    setError,
    setLoading,

    setSuccess,
    setFailure,
    reset,
  };
}