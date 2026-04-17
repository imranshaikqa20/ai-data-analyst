package com.project.service;

import org.springframework.stereotype.Service;

import java.util.*;

@Service
public class InsightService {

    public String generateInsights(List<Map<String, String>> data) {

        if (data == null || data.isEmpty()) {
            return "⚠️ No data available to analyze.";
        }

        StringBuilder ai = new StringBuilder();

        int total = data.size();

        ai.append("💡 AI Data Insight\n\n");
        ai.append("📊 Dataset contains ").append(total).append(" records.\n\n");

        double totalSales = 0;
        double maxSales = Double.MIN_VALUE;
        double minSales = Double.MAX_VALUE;

        String topUser = "";
        String lowUser = "";

        Map<String, Double> regionMap = new HashMap<>();
        Map<String, Double> productMap = new HashMap<>();
        Map<String, Double> dateMap = new TreeMap<>();

        // ===============================
        //  DATA PROCESSING
        // ===============================
        for (Map<String, String> row : data) {

            double sales = parse(row.get("sales"));
            totalSales += sales;

            if (sales > maxSales) {
                maxSales = sales;
                topUser = row.getOrDefault("username", "N/A");
            }

            if (sales < minSales) {
                minSales = sales;
                lowUser = row.getOrDefault("username", "N/A");
            }

            String region = row.getOrDefault("region", "Unknown");
            regionMap.put(region, regionMap.getOrDefault(region, 0.0) + sales);

            String product = row.getOrDefault("product", "Unknown");
            productMap.put(product, productMap.getOrDefault(product, 0.0) + sales);

            String date = row.getOrDefault("date", "Unknown");
            dateMap.put(date, dateMap.getOrDefault(date, 0.0) + sales);
        }

        double avg = totalSales / total;

        // ===============================
        //  SUMMARY
        // ===============================
        ai.append("📈 Sales Overview:\n");
        ai.append("• Total Sales: ").append((int) totalSales).append("\n");
        ai.append("• Average Sales: ").append(String.format("%.2f", avg)).append("\n\n");

        // ===============================
        //  PERFORMANCE
        // ===============================
        ai.append("🏆 Performance Insights:\n");
        ai.append("• ").append(topUser).append(" leads with highest sales (")
                .append((int) maxSales).append(")\n");

        ai.append("• ").append(lowUser).append(" shows lowest contribution (")
                .append((int) minSales).append(")\n\n");

        // ===============================
        //  REGION
        // ===============================
        String topRegion = Collections.max(regionMap.entrySet(), Map.Entry.comparingByValue()).getKey();
        String lowRegion = Collections.min(regionMap.entrySet(), Map.Entry.comparingByValue()).getKey();

        ai.append("🌍 Regional Insights:\n");
        ai.append("• ").append(topRegion).append(" dominates with highest revenue\n");
        ai.append("• ").append(lowRegion).append(" requires attention due to low performance\n\n");

        // ===============================
        //  PRODUCT
        // ===============================
        String topProduct = Collections.max(productMap.entrySet(), Map.Entry.comparingByValue()).getKey();

        ai.append("🛒 Product Insights:\n");
        ai.append("• ").append(topProduct).append(" is the best-selling product\n\n");

        // ===============================
        //  TREND + % GROWTH
        // ===============================
        ai.append("📅 Sales Trend:\n");

        List<String> months = new ArrayList<>(dateMap.keySet());

        for (String m : months) {
            ai.append("• ").append(m)
                    .append(" → ").append(dateMap.get(m).intValue())
                    .append("\n");
        }

        ai.append("\n📈 Growth Analysis:\n");

        boolean increasing = true;

        for (int i = 1; i < months.size(); i++) {

            double prev = dateMap.get(months.get(i - 1));
            double curr = dateMap.get(months.get(i));

            if (prev == 0) continue;

            double change = ((curr - prev) / prev) * 100;

            if (change > 0) {
                ai.append("• Sales increased by ")
                        .append(String.format("%.1f", change))
                        .append("% in ")
                        .append(months.get(i))
                        .append("\n");
            } else {
                ai.append("• Sales decreased by ")
                        .append(String.format("%.1f", Math.abs(change)))
                        .append("% in ")
                        .append(months.get(i))
                        .append("\n");
                increasing = false;
            }
        }

        ai.append("\n");

        if (increasing) {
            ai.append("📈 Overall, sales show a consistent upward trend.\n\n");
        } else {
            ai.append("📊 Sales show fluctuations across months.\n\n");
        }

        // ===============================
        //  SMART RECOMMENDATIONS
        // ===============================
        ai.append("💡 AI Recommendations:\n");
        ai.append("• Improve performance in ").append(lowRegion).append("\n");
        ai.append("• Increase promotion for ").append(topProduct).append("\n");
        ai.append("• Maintain consistency across all regions\n");

        if (avg < 500) {
            ai.append("• Sales are below optimal levels — strategy improvement required\n");
        } else {
            ai.append("• Sales performance is stable with growth opportunities\n");
        }

        return ai.toString();
    }

    private double parse(String val) {
        try {
            return Double.parseDouble(val);
        } catch (Exception e) {
            return 0;
        }
    }
}