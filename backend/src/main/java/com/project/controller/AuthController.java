package com.project.controller;

import com.project.model.User;
import com.project.service.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
@CrossOrigin(origins = "http://localhost:3000") // 🔥 FIXED CORS
public class AuthController {

    @Autowired
    private AuthService authService;

    // ===============================
    //  REGISTER
    // ===============================
    @PostMapping("/register")
    public String register(@RequestBody User user) {

        System.out.println("📝 Register request: " + user.getUsername());

        if (user.getUsername() == null || user.getPassword() == null) {
            return "INVALID_INPUT";
        }

        String result = authService.register(user);

        return result; // "User registered successfully" OR "User already exists"
    }

    // ===============================
    //LOGIN
    // ===============================
    @PostMapping("/login")
    public String login(@RequestBody User user) {

        System.out.println("🔐 Login attempt: " + user.getUsername());

        if (user.getUsername() == null || user.getPassword() == null) {
            return "INVALID_INPUT";
        }

        boolean success = authService.login(user);

        if (success) {
            return "SUCCESS";
        } else {
            return "INVALID";
        }
    }
}