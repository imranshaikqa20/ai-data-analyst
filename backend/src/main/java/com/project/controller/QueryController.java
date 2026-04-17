package com.project.controller;

import com.project.model.QueryRequest;
import com.project.model.QueryResponse;
import com.project.service.DataService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:3000") // 🔥 FIXED CORS
public class QueryController {

    @Autowired
    private DataService dataService;

    // ===============================
    //  MAIN QUERY API
    // ===============================
    @PostMapping("/query")
    public ResponseEntity<QueryResponse> handleQuery(@RequestBody QueryRequest request) {

        QueryResponse response = new QueryResponse();

        try {
            // ===============================
            //  1. VALIDATION
            // ===============================
            if (request == null || request.getQuery() == null || request.getQuery().trim().isEmpty()) {

                System.out.println("❌ Empty query received");

                response.setStatus("ERROR");
                response.setMessage("Query cannot be empty");

                return ResponseEntity.badRequest().body(response);
            }

            System.out.println("🔥 Query Received: " + request.getQuery());

            // ===============================
            //  2. SERVICE CALL
            // ===============================
            response = dataService.handleQuery(request.getQuery());

            // ===============================
            //  3. SAFETY CHECK
            // ===============================
            if (response == null) {
                response = new QueryResponse();
                response.setStatus("ERROR");
                response.setMessage("No response from service");
                return ResponseEntity.internalServerError().body(response);
            }

            if (response.getStatus() == null) {
                response.setStatus("SUCCESS");
            }

            System.out.println("✅ Query processed successfully");

            return ResponseEntity.ok(response);

        } catch (Exception e) {

            // ===============================
            //  ERROR HANDLING
            // ===============================
            System.out.println("❌ Error processing query: " + e.getMessage());

            response.setStatus("ERROR");
            response.setMessage("Failed to process query");

            return ResponseEntity.internalServerError().body(response);
        }
    }
}