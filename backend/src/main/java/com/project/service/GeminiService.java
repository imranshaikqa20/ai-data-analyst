package com.project.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.io.*;
import java.net.HttpURLConnection;
import java.net.URL;

@Service
public class GeminiService {

    @Value("${gemini.api.key}")
    private String apiKey;

    @Value("${gemini.api.url}")
    private String apiUrl;

    public String generateInsight(String prompt) {

        try {
            //  Better prompt
            String finalPrompt = "You are a data analyst. Analyze this data and give clear business insights:\n\n"
                    + prompt;

            URL url = new URL(apiUrl + "?key=" + apiKey);
            HttpURLConnection conn = (HttpURLConnection) url.openConnection();

            conn.setRequestMethod("POST");
            conn.setRequestProperty("Content-Type", "application/json");
            conn.setDoOutput(true);

            String requestBody = buildRequest(finalPrompt);

            try (OutputStream os = conn.getOutputStream()) {
                os.write(requestBody.getBytes("utf-8"));
            }

            int responseCode = conn.getResponseCode();

            InputStream inputStream = (responseCode == 200)
                    ? conn.getInputStream()
                    : conn.getErrorStream();

            BufferedReader reader = new BufferedReader(new InputStreamReader(inputStream));
            StringBuilder response = new StringBuilder();

            String line;
            while ((line = reader.readLine()) != null) {
                response.append(line);
            }

            reader.close();

            //  DEBUG LOG (IMPORTANT)
            System.out.println("🤖 Gemini RAW Response: " + response);

            String result = extractText(response.toString());

            System.out.println("🤖 Gemini Insight Response: " + result);

            return result;

        } catch (Exception e) {
            e.printStackTrace();
            return "No insight generated";
        }
    }

    // ===============================
    //  BUILD REQUEST
    // ===============================
    private String buildRequest(String prompt) {
        return """
        {
          "contents": [
            {
              "parts": [
                {
                  "text": "%s"
                }
              ]
            }
          ]
        }
        """.formatted(prompt.replace("\"", "\\\""));
    }

    // ===============================
    //  SAFE PARSER (FIXED)
    // ===============================
    private String extractText(String json) {

        try {
            // Find "text": "...actual response..."
            int textIndex = json.indexOf("\"text\":");

            if (textIndex == -1) {
                return "No insight generated";
            }

            int start = json.indexOf("\"", textIndex + 7) + 1;
            int end = json.indexOf("\"", start);

            String text = json.substring(start, end);

            // Clean escape characters
            return text.replace("\\n", " ")
                    .replace("\\\"", "\"");

        } catch (Exception e) {
            return "Error parsing AI response";
        }
    }
}