package com.project.service;

import com.project.utils.CSVParserUtil;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.util.*;

@Service
public class CSVService {

    //  Shared dataset (used across application)
    public static List<Map<String, String>> dataset = new ArrayList<>();

    // ===============================
    //  MAIN CSV PROCESS METHOD
    // ===============================
    public void processCSV(MultipartFile file) {

        try {
            //  1. Validate file
            validateFile(file);

            System.out.println("📁 File received: " + file.getOriginalFilename());
            System.out.println("📦 File size: " + file.getSize() + " bytes");

            //  2. Parse CSV
            List<Map<String, String>> parsedData = CSVParserUtil.parseCSV(file);

            //  3. Validate parsed data
            if (parsedData == null || parsedData.isEmpty()) {
                throw new RuntimeException("CSV parsed but contains no data");
            }

            //  4. Assign to global dataset
            dataset = parsedData;

            // 5. Debug logs
            System.out.println("✅ CSV parsed successfully!");
            System.out.println("📊 Total rows: " + dataset.size());

            // Print first 5 rows
            for (int i = 0; i < Math.min(5, dataset.size()); i++) {
                System.out.println("🔹 Row " + (i + 1) + ": " + dataset.get(i));
            }

        } catch (Exception e) {
            System.out.println("❌ ERROR while processing CSV:");
            e.printStackTrace();
            throw new RuntimeException("Failed to process CSV file: " + e.getMessage());
        }
    }

    // ===============================
    //  FILE VALIDATION
    // ===============================
    private void validateFile(MultipartFile file) {

        if (file == null) {
            throw new RuntimeException("File is null");
        }

        if (file.isEmpty()) {
            throw new RuntimeException("Uploaded file is empty");
        }

        String fileName = file.getOriginalFilename();

        if (fileName == null || !fileName.toLowerCase().endsWith(".csv")) {
            throw new RuntimeException("Only CSV files are allowed");
        }
    }

    // ===============================
    //  GET DATASET
    // ===============================
    public List<Map<String, String>> getDataset() {
        return dataset;
    }

    // ===============================
    //  CLEAR DATASET (Optional)
    // ===============================
    public void clearDataset() {
        dataset.clear();
        System.out.println("🧹 Dataset cleared");
    }

    // ===============================
    //  CHECK IF DATA LOADED
    // ===============================
    public boolean isDatasetLoaded() {
        return dataset != null && !dataset.isEmpty();
    }
}