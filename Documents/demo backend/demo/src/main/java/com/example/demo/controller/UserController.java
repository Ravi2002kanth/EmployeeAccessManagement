package com.example.demo.controller;

import com.example.demo.entity.Product;
import com.example.demo.entity.User;
import com.example.demo.repository.UserProductAccessRepository;
import com.example.demo.repository.UserRepository;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/user")
public class UserController {

    private final UserRepository userRepo;
    private final UserProductAccessRepository accessRepo;

    public UserController(UserRepository userRepo,
                          UserProductAccessRepository accessRepo) {
        this.userRepo = userRepo;
        this.accessRepo = accessRepo;
    }

    @GetMapping("/products")
    public ResponseEntity<?> getMyProducts(Authentication authentication) {

        if (authentication == null || !authentication.isAuthenticated()) {
            return ResponseEntity.status(401).body("Unauthorized");
        }

        String username = authentication.getName();

        User user = userRepo.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        List<Product> products = accessRepo.findByUser(user).stream()
                .map(access -> access.getProduct())
                .toList();

        return ResponseEntity.ok(products);
    }
}