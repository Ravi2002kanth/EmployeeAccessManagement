package com.example.demo.controller;

import java.util.*;


import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import com.example.demo.config.JwtService;
import com.example.demo.dto.UserResponse;
import com.example.demo.entity.User;
import com.example.demo.repository.UserRepository;

//import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletResponse;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final UserRepository repo;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthController(UserRepository repo,
                          PasswordEncoder passwordEncoder,
                          JwtService jwtService) {
        this.repo = repo;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    // 🔹 PUBLIC REGISTER (Always USER)
    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody User user) {

        if (repo.findByUsername(user.getUsername()).isPresent()) {
            return ResponseEntity.badRequest()
                    .body(Map.of("error", "Username already exists"));
        }

        user.setPassword(passwordEncoder.encode(user.getPassword()));

        // Force role to USER (no privilege escalation)
        user.setRole("USER");

        repo.save(user);

        return ResponseEntity.ok(
                Map.of("message", "User registered successfully"));
    }

    // 🔹 LOGIN
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody User req,
                                   HttpServletResponse response) {

        Optional<User> optionalUser =
                repo.findByUsername(req.getUsername());

        if (optionalUser.isEmpty()) {
            return ResponseEntity.status(401)
                    .body(Map.of("error", "Invalid credentials"));
        }

        User user = optionalUser.get();

        if (!passwordEncoder.matches(
                req.getPassword(),
                user.getPassword())) {

            return ResponseEntity.status(401)
                    .body(Map.of("error", "Invalid credentials"));
        }

        // 🔐 Generate JWT
        String token = jwtService.generateToken(user);

        // 🔥 PRODUCTION-READY COOKIE
        response.addHeader("Set-Cookie",
                "auth_token=" + token +
                "; HttpOnly" +
                "; Path=/" +
                "; Max-Age=3600" +
                "; SameSite=Strict"
                // + "; Secure"  // 🔥 enable this in production (HTTPS)
        );

        return ResponseEntity.ok(Map.of(
                "username", user.getUsername(),
                "role", user.getRole()
        ));
    }
    
    @PostMapping("/refresh")
    public ResponseEntity<?> refreshToken(
    		@CookieValue(name="refresh_token",required=false)String refreshToken){
    	if(refreshToken==null || jwtService.validateToken(refreshToken)) {
    		return ResponseEntity.status(401).body("Invalid refresh token");
    	}
    	String username=jwtService.extractUsername(refreshToken);
    	String role=jwtService.extractRole(refreshToken);
    	String newAccessToken=jwtService.generateToken(username,role);
    	
    	return ResponseEntity.ok(Map.of("accessToken",newAccessToken));
    }

    // 🔹 LOGOUT
    @PostMapping("/logout")
    public ResponseEntity<?> logout(HttpServletResponse response) {

        response.addHeader("Set-Cookie",
                "auth_token=;" +
                " HttpOnly;" +
                " Path=/;" +
                " Max-Age=0;" +
                " SameSite=Strict"
                // + "; Secure"  // 🔥 enable in production
        );

        return ResponseEntity.ok(
                Map.of("message", "Logged out successfully"));
    }

    // 🔹 CURRENT USER
    @GetMapping("/me")
    public ResponseEntity<?> currentUser(
            org.springframework.security.core.Authentication authentication) {

        if (authentication == null || !authentication.isAuthenticated()) {
            return ResponseEntity.status(401).body("Not authenticated");
        }

        String username = authentication.getName();

        User user = repo.findByUsername(username)
                .orElseThrow();

        return ResponseEntity.ok(
                new UserResponse(
                        user.getId(),
                        user.getUsername(),
                        user.getRole()
                )
        );
    }
   
}
