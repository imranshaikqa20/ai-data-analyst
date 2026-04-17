package com.project.model;

import java.util.List;
import java.util.Map;

public class QueryResponse {

    private String status;   // SUCCESS / ERROR
    private String message;  // Optional message
    private List<Map<String, String>> data;
    private String insight;

    //  Default Constructor
    public QueryResponse() {
    }

    //  Success Constructor
    public QueryResponse(List<Map<String, String>> data, String insight) {
        this.status = "SUCCESS";
        this.data = data;
        this.insight = insight;
    }

    //  Full Constructor
    public QueryResponse(String status, String message, List<Map<String, String>> data, String insight) {
        this.status = status;
        this.message = message;
        this.data = data;
        this.insight = insight;
    }

    // ===============================
    // Getters
    // ===============================
    public String getStatus() {
        return status;
    }

    public String getMessage() {
        return message;
    }

    public List<Map<String, String>> getData() {
        return data;
    }

    public String getInsight() {
        return insight;
    }

    // ===============================
    //  Setters
    // ===============================
    public void setStatus(String status) {
        this.status = status;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public void setData(List<Map<String, String>> data) {
        this.data = data;
    }

    public void setInsight(String insight) {
        this.insight = insight;
    }

    // ===============================
    //  toString (Debugging)
    // ===============================
    @Override
    public String toString() {
        return "QueryResponse{" +
                "status='" + status + '\'' +
                ", message='" + message + '\'' +
                ", data=" + data +
                ", insight='" + insight + '\'' +
                '}';
    }
}