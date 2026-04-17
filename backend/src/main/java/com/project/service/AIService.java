package com.project.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

@Service
public class AIService {

    @Autowired
    private GeminiService geminiService;

    // ===============================
    //  QUERY → STRUCTURED
    // ===============================
    public Map<String, Object> convertToStructuredQuery(String query) {

        try {
            Map<String, Object> aiResult = callGemini(query);

            if (aiResult != null && !aiResult.isEmpty()) {
                System.out.println("✅ Gemini Output: " + aiResult);
                return aiResult;
            }

        } catch (Exception e) {
            System.out.println("⚠️ Gemini failed: " + e.getMessage());
        }

        Map<String, Object> fallback = fallbackLogic(query);
        System.out.println("🧠 Fallback Output: " + fallback);

        return fallback;
    }

    // ===============================
    //  GEMINI PARSER
    // ===============================
    private Map<String, Object> callGemini(String query) {

        String prompt = """
        Convert user query into JSON:
        fields: operation, column, metric, limit, value

        Return ONLY JSON.

        Query: %s
        """.formatted(query);

        String aiResponse = geminiService.generateInsight(prompt);

        if (aiResponse == null || aiResponse.isEmpty()) return null;

        aiResponse = aiResponse.replace("```json", "")
                .replace("```", "")
                .trim();

        try {
            return jsonToMap(aiResponse);
        } catch (Exception e) {
            return null;
        }
    }

    private Map<String, Object> jsonToMap(String json) {
        Map<String, Object> map = new HashMap<>();

        json = json.replace("{", "").replace("}", "").replace("\"", "");
        String[] pairs = json.split(",");

        for (String pair : pairs) {
            String[] kv = pair.split(":");
            if (kv.length == 2) {
                map.put(kv[0].trim(), kv[1].trim());
            }
        }

        return map;
    }

    // ===============================
    //  FALLBACK LOGIC (UPDATED)
    // ===============================
    private Map<String, Object> fallbackLogic(String query) {

        Map<String, Object> result = new HashMap<>();

        if (query == null || query.trim().isEmpty()) {
            result.put("operation", "COUNT");
            return result;
        }

        query = query.toLowerCase().trim();

        //  NEW FEATURES

        if (query.contains("trend") || query.contains("monthly")) {
            result.put("operation", "TREND");
            return result;
        }

        if (query.contains("product") && query.contains("top")) {
            result.put("operation", "TOP_PRODUCT");
            result.put("limit", 5);
            return result;
        }

        if (query.contains("highest") && query.contains("region")) {
            result.put("operation", "MAX_REGION");
            return result;
        }

        if (query.contains("average")) {
            result.put("operation", "AVG");
            return result;
        }

        //  EXISTING

        if (query.contains(">")) {
            String[] parts = query.split(">");
            result.put("operation", "FILTER_GT");
            result.put("column", parts[0].trim());
            result.put("value", parts[1].trim());
            return result;
        }

        if (query.contains("<")) {
            String[] parts = query.split("<");
            result.put("operation", "FILTER_LT");
            result.put("column", parts[0].trim());
            result.put("value", parts[1].trim());
            return result;
        }

        if (query.contains("=")) {
            String[] parts = query.split("=");
            result.put("operation", "FILTER_EQ");
            result.put("column", parts[0].trim());
            result.put("value", parts[1].trim());
            return result;
        }

        if (query.contains("group by")) {
            result.put("operation", "GROUP");

            if (query.contains("username")) result.put("column", "username");
            else if (query.contains("region")) result.put("column", "region");
            else if (query.contains("product")) result.put("column", "product");

            return result;
        }

        if (query.contains("top")) {
            result.put("operation", "TOP");

            Matcher m = Pattern.compile("\\d+").matcher(query);
            result.put("limit", m.find() ? Integer.parseInt(m.group()) : 5);

            result.put("metric", "sales");
            return result;
        }

        if (query.contains("total")) {
            result.put("operation", "TOTAL");
            result.put("metric", "sales");
            return result;
        }

        result.put("operation", "COUNT");
        return result;
    }

    // ===============================
    //  SAFE PARSER
    // ===============================
    private int parseSafe(String val) {
        try {
            return Integer.parseInt(val);
        } catch (Exception e) {
            return 0;
        }
    }

    // ===============================
    //  INSIGHT
    // ===============================
    public String generateSmartInsight(List<Map<String, String>> data, String summary) {
        return "• Insight generation working (Gemini + fallback)";
    }
}