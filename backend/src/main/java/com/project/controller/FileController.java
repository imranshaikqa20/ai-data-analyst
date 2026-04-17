package com.project.controller;

import com.project.service.CSVService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:3000") // 🔥 CORS FIX
public class FileController {

    @Autowired
    private CSVService csvService;

    // ===============================
    //  UPLOAD CSV API
    // ===============================
    @PostMapping("/upload")
    public ResponseEntity<String> uploadFile(@RequestParam("file") MultipartFile file) {

        try {
            System.out.println("🔥 Upload API HIT!");

            // ===============================
            //  VALIDATION
            // ===============================
            if (file == null || file.isEmpty()) {
                System.out.println("❌ File is empty!");
                return ResponseEntity.badRequest().body("❌ File is empty!");
            }

            String fileName = file.getOriginalFilename();

            if (fileName == null || !fileName.toLowerCase().endsWith(".csv")) {
                System.out.println("❌ Invalid file type!");
                return ResponseEntity.badRequest().body("❌ Only CSV files are allowed!");
            }

            // ===============================
            //  LOG FILE INFO
            // ===============================
            System.out.println("📁 File Name: " + fileName);
            System.out.println("📦 File Size: " + file.getSize() + " bytes");
            System.out.println("📄 Content Type: " + file.getContentType());

            // ===============================
            // 🚀 PROCESS CSV
            // ===============================
            csvService.processCSV(file);

            System.out.println("✅ CSV processed successfully!");

            return ResponseEntity.ok("✅ CSV uploaded successfully!");

        } catch (Exception e) {

            System.out.println("❌ ERROR during upload:");
            e.printStackTrace();

            return ResponseEntity
                    .status(500)
                    .body("❌ Upload failed: " + e.getMessage());
        }
    }

    // ===============================
    //  GET DATA (DEBUG API)
    // ===============================
    @GetMapping("/data")
    public ResponseEntity<?> getData() {

        try {
            List<Map<String, String>> data = csvService.getDataset();

            if (data == null || data.isEmpty()) {
                System.out.println("⚠️ No data available");
                return ResponseEntity.ok("⚠️ No data available");
            }

            System.out.println("📊 Returning dataset. Rows: " + data.size());

            return ResponseEntity.ok(data);

        } catch (Exception e) {

            System.out.println("❌ Error fetching data:");
            e.printStackTrace();

            return ResponseEntity
                    .status(500)
                    .body("❌ Error fetching data: " + e.getMessage());
        }
    }
}