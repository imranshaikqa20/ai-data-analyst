import axios from "axios";

// ===============================
//  AXIOS INSTANCE
// ===============================
const API = axios.create({
  baseURL: "http://localhost:8080/api",
  timeout: 15000,
});

// ===============================
//  REQUEST INTERCEPTOR
// ===============================
API.interceptors.request.use(
  (config) => {
    console.log("📤 Request:", config.method?.toUpperCase(), config.url);
    return config;
  },
  (error) => Promise.reject(error)
);

// ===============================
//  RESPONSE INTERCEPTOR
// ===============================
API.interceptors.response.use(
  (response) => {
    console.log("✅ Response:", response.data);
    return response;
  },
  (error) => {
    console.error("❌ API Error:", error);

    let errorMessage = "Something went wrong";

    if (error.response) {
      const data = error.response.data;

      if (data?.message) {
        errorMessage = data.message;
      } else if (typeof data === "string") {
        errorMessage = data;
      } else {
        errorMessage = JSON.stringify(data);
      }
    } else if (error.request) {
      errorMessage = "⚠️ Server not responding. Please start backend.";
    } else {
      errorMessage = error.message;
    }

    // ❌ DO NOT use alert (Dashboard handles UI)
    return Promise.reject(new Error(errorMessage));
  }
);

// ===============================
//  FILE UPLOAD API
// ===============================
export const uploadFile = async (file) => {
  try {
    const formData = new FormData();
    formData.append("file", file);

    const response = await API.post("/upload", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    return response.data;

  } catch (error) {
    console.error("Upload Error:", error.message);

    return {
      status: "ERROR",
      message: error.message,
    };
  }
};

// ===============================
//  QUERY API
// ===============================
export const sendQuery = async (query) => {
  try {
    const response = await API.post("/query", { query });

    const res = response.data;

    // ✅ RETURN FULL STRUCTURE
    return {
      status: res.status || "SUCCESS",
      message: res.message || "",
      data: res.data || [],
      insight: res.insight || "",
    };

  } catch (error) {
    console.error("Query Error:", error.message);

    // ✅ RETURN ERROR STRUCTURE (NO THROW)
    return {
      status: "ERROR",
      message: error.message,
      data: [],
      insight: "",
    };
  }
};

// ===============================
//  HEALTH CHECK (OPTIONAL)
// ===============================
export const checkBackend = async () => {
  try {
    const res = await API.get("/health");
    return res.data;
  } catch (error) {
    return null;
  }
};

export default API;