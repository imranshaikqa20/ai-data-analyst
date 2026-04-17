import { useState } from "react";
import { sendQuery } from "../services/api";

export default function useQuery() {
  const [query, setQuery] = useState("");
  const [data, setData] = useState([]);
  const [insight, setInsight] = useState("");
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // ===============================
  //  RUN QUERY (AI CALL)
  // ===============================
  const runQuery = async (customQuery) => {
    const finalQuery = customQuery || query;

    if (!finalQuery.trim()) return;

    try {
      setLoading(true);
      setError("");
      setStatus("");

      const res = await sendQuery(finalQuery);

      //  Handle error
      if (res.status === "ERROR") {
        setError(res.message);
        setData([]);
        setInsight("");
        setStatus("ERROR");
        return;
      }

      //  Success
      setData(res.data || []);
      setInsight(
        res.insight ||
        "🤖 AI couldn't generate insight. Showing fallback result."
      );
      setStatus("SUCCESS");

    } catch (err) {
      console.error("❌ Hook Error:", err);

      setError("Something went wrong");
      setStatus("ERROR");
      setData([]);
      setInsight("");

    } finally {
      setLoading(false);
    }
  };

  return {
    query,
    setQuery,
    data,
    insight,
    status,
    error,
    loading,
    runQuery,
  };
}