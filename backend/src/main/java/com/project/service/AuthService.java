package com.project.service;

import com.project.model.User;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

@Service
public class AuthService {

    //  In-memory user store (username → password hash)
    private final Map<String, String> users = new HashMap<>();

    // ===============================
    //  REGISTER USER
    // ===============================
    public String register(User user) {

        if (!isValid(user)) {
            return "INVALID_INPUT";
        }

        String username = normalize(user.getUsername());
        String password = user.getPassword().trim();

        if (users.containsKey(username)) {
            System.out.println("⚠️ User already exists: " + username);
            return "User already exists";
        }

        //  HASH PASSWORD (basic security)
        String hashedPassword = hash(password);

        users.put(username, hashedPassword);

        System.out.println("✅ User registered: " + username);

        return "User registered successfully";
    }

    // ===============================
    //  LOGIN USER
    // ===============================
    public boolean login(User user) {

        if (!isValid(user)) {
            return false;
        }

        String username = normalize(user.getUsername());
        String password = user.getPassword().trim();

        if (!users.containsKey(username)) {
            System.out.println("❌ User not found: " + username);
            return false;
        }

        String storedHash = users.get(username);

        //  Compare hashed password
        boolean success = storedHash.equals(hash(password));

        if (success) {
            System.out.println("✅ Login success: " + username);
        } else {
            System.out.println("❌ Wrong password for: " + username);
        }

        return success;
    }

    // ===============================
    //  HELPER METHODS
    // ===============================

    //  Validate user input
    private boolean isValid(User user) {
        return user != null &&
                user.getUsername() != null &&
                user.getPassword() != null &&
                !user.getUsername().trim().isEmpty() &&
                !user.getPassword().trim().isEmpty();
    }

    // Normalize username
    private String normalize(String username) {
        return username.trim().toLowerCase();
    }

    //  Simple hash (for demo only)
    private String hash(String input) {
        return Integer.toHexString(input.hashCode());
    }
}