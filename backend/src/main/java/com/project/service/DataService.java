package com.project.service;

import com.project.model.QueryResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.*;

@Service
public class DataService {

    @Autowired
    private AIService aiService;

    @Autowired
    private InsightService insightService;

    public QueryResponse handleQuery(String query) {

        Map<String, Object> ai = aiService.convertToStructuredQuery(query);

        String operation = (String) ai.getOrDefault("operation", "UNKNOWN");
        String column = (String) ai.getOrDefault("column", "");
        String value = (String) ai.getOrDefault("value", "");
        int limit = ai.get("limit") != null ? Integer.parseInt(ai.get("limit").toString()) : 5;

        List<Map<String, String>> data = CSVService.dataset;

        QueryResponse res = new QueryResponse();

        if (data == null || data.isEmpty()) {
            res.setStatus("ERROR");
            res.setMessage("Upload CSV first");
            return res;
        }

        List<Map<String, String>> result = new ArrayList<>();

        try {

            switch (operation.toUpperCase()) {

                case "TREND":
                    result = monthlyTrend(data);
                    break;

                case "TOP_PRODUCT":
                    result = topProducts(data, limit);
                    break;

                case "MAX_REGION":
                    result = highestRegion(data);
                    break;

                case "AVG":
                case "AVERAGE":
                    result = averageSales(data);
                    break;

                case "FILTER_GT":
                    result = filterGreaterThan(data, column, value);
                    break;

                case "FILTER_LT":
                    result = filterLessThan(data, column, value);
                    break;

                case "FILTER_EQ":
                    result = filterEquals(data, column, value);
                    break;

                case "GROUP":
                    result = groupBy(data, column);
                    break;

                case "TOTAL":
                case "COUNT":
                    result = data;
                    break;

                default:
                    res.setStatus("ERROR");
                    res.setMessage("AI could not understand query");
                    return res;
            }

            // ===============================
            //  ALWAYS GENERATE INSIGHT
            // ===============================
            String insight = insightService.generateInsights(result);

            res.setData(result);
            res.setInsight(insight);
            res.setStatus("SUCCESS");

        } catch (Exception e) {
            res.setStatus("ERROR");
            res.setMessage("Error: " + e.getMessage());
        }

        return res;
    }

    // ===============================
    // MONTHLY TREND
    // ===============================
    private List<Map<String, String>> monthlyTrend(List<Map<String, String>> data) {

        Map<String, Integer> map = new TreeMap<>();

        for (Map<String, String> row : data) {
            String date = row.getOrDefault("date", "Unknown");
            int sales = parseSafe(row.get("sales"));
            map.put(date, map.getOrDefault(date, 0) + sales);
        }

        List<Map<String, String>> result = new ArrayList<>();

        for (Map.Entry<String, Integer> e : map.entrySet()) {
            result.add(Map.of(
                    "date", e.getKey(),
                    "sales", String.valueOf(e.getValue())
            ));
        }

        return result;
    }

    // ===============================
    // TOP PRODUCTS
    // ===============================
    private List<Map<String, String>> topProducts(List<Map<String, String>> data, int limit) {

        Map<String, Integer> map = new HashMap<>();

        for (Map<String, String> row : data) {
            String product = row.getOrDefault("product", "Unknown");
            int sales = parseSafe(row.get("sales"));
            map.put(product, map.getOrDefault(product, 0) + sales);
        }

        return map.entrySet().stream()
                .sorted((a, b) -> b.getValue().compareTo(a.getValue()))
                .limit(limit)
                .map(e -> Map.of(
                        "product", e.getKey(),
                        "sales", String.valueOf(e.getValue())
                ))
                .toList();
    }

    // ===============================
    //  HIGHEST REGION
    // ===============================
    private List<Map<String, String>> highestRegion(List<Map<String, String>> data) {

        Map<String, Integer> map = new HashMap<>();

        for (Map<String, String> row : data) {
            String region = row.getOrDefault("region", "Unknown");
            int sales = parseSafe(row.get("sales"));
            map.put(region, map.getOrDefault(region, 0) + sales);
        }

        if (map.isEmpty()) return new ArrayList<>();

        String top = Collections.max(map.entrySet(), Map.Entry.comparingByValue()).getKey();

        return List.of(Map.of(
                "region", top,
                "sales", String.valueOf(map.get(top))
        ));
    }

    // ===============================
    //  AVERAGE SALES
    // ===============================
    private List<Map<String, String>> averageSales(List<Map<String, String>> data) {

        if (data.isEmpty()) return new ArrayList<>();

        int total = data.stream()
                .mapToInt(d -> parseSafe(d.get("sales")))
                .sum();

        double avg = (double) total / data.size();

        return List.of(Map.of(
                "average_sales", String.format("%.2f", avg)
        ));
    }

    // ===============================
    //  GROUP BY
    // ===============================
    private List<Map<String, String>> groupBy(List<Map<String, String>> data, String column) {

        Map<String, Integer> map = new HashMap<>();

        for (Map<String, String> row : data) {
            String key = row.getOrDefault(column, "UNKNOWN");
            map.put(key, map.getOrDefault(key, 0) + 1);
        }

        List<Map<String, String>> result = new ArrayList<>();

        for (Map.Entry<String, Integer> e : map.entrySet()) {
            result.add(Map.of(
                    column, e.getKey(),
                    "count", String.valueOf(e.getValue())
            ));
        }

        return result;
    }

    // ===============================
    //  FILTER METHODS
    // ===============================
    private List<Map<String, String>> filterGreaterThan(List<Map<String, String>> data, String column, String value) {
        int val = parseSafe(value);
        return data.stream()
                .filter(d -> parseSafe(d.get(column)) > val)
                .toList();
    }

    private List<Map<String, String>> filterLessThan(List<Map<String, String>> data, String column, String value) {
        int val = parseSafe(value);
        return data.stream()
                .filter(d -> parseSafe(d.get(column)) < val)
                .toList();
    }

    private List<Map<String, String>> filterEquals(List<Map<String, String>> data, String column, String value) {
        return data.stream()
                .filter(d -> value.equalsIgnoreCase(d.get(column)))
                .toList();
    }

    // ===============================
    //  SAFE PARSE
    // ===============================
    private int parseSafe(String value) {
        try {
            return Integer.parseInt(value);
        } catch (Exception e) {
            return 0;
        }
    }
}