package com.example.demo.controller;

import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.stream.Collectors;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import com.example.demo.config.JwtService;
import com.example.demo.dto.AssignProductRequest;
import com.example.demo.dto.CreateUserRequest;
import com.example.demo.dto.ProductRequest;
import com.example.demo.dto.UserResponse;
import com.example.demo.entity.AuditLog;
import com.example.demo.entity.Product;
import com.example.demo.entity.User;
import com.example.demo.entity.UserProductAccess;
import com.example.demo.repository.AuditLogRepository;
import com.example.demo.repository.ProductRepository;
import com.example.demo.repository.UserProductAccessRepository;
import com.example.demo.repository.UserRepository;

import jakarta.persistence.EntityNotFoundException;
import jakarta.servlet.http.HttpServletRequest;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    private final UserRepository repo;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final ProductRepository productRepo;
    private final UserProductAccessRepository accessRepo;
    private final AuditLogRepository auditRepo;
    public AdminController(UserRepository repo,
                           PasswordEncoder passwordEncoder,
                           JwtService jwtService,ProductRepository productRepo,UserProductAccessRepository accessRepo,AuditLogRepository auditRepo) {
        this.repo = repo;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
        this.productRepo=productRepo;
        this.accessRepo=accessRepo;
        this.auditRepo=auditRepo;
    }

    // 🔐 ADMIN CHECK
//    private boolean isAdmin(String token) {
//
//        if (token == null || !jwtService.validateToken(token)) {
//            return false;
//        }
//
//        return "ADMIN".equals(jwtService.extractRole(token));
//    }

    // 🔹 GET ALL USERS
    @PreAuthorize("hasRole('ADMIN')")
    @GetMapping("/users")
    public ResponseEntity<?> getAllUsers(
            @CookieValue(name = "auth_token", required = false) String token) {

//        if (!isAdmin(token)) {
//            return ResponseEntity.status(403)
//                    .body("Access denied");
//        }
        List<UserResponse> response = repo.findAll().stream()
                .map(u -> new UserResponse(
                        u.getId(),
                        u.getUsername(),
                        u.getRole()
                ))
                .collect(Collectors.toList());

        return ResponseEntity.ok(response);
    }
    @PreAuthorize("hasRole('ADMIN')")
    // 🔹 CREATE USER (ADMIN ONLY)
    @PostMapping("/create-user")
    public ResponseEntity<?> createUser(
            @RequestBody CreateUserRequest request,
            @CookieValue(name = "auth_token", required = false) String token,HttpServletRequest httpRequest) {

//        if (!isAdmin(token)) {
//            return ResponseEntity.status(403)
//                    .body("Access denied");
//        }

        if (repo.findByUsername(request.getUsername()).isPresent()) {
            return ResponseEntity.badRequest()
                    .body("Username already exists");
        }

        User user = new User();
        user.setUsername(request.getUsername());
        user.setPassword(
                passwordEncoder.encode(request.getPassword())
        );

        user.setRole(
                request.getRole() == null ? "USER" : request.getRole()
        );

        repo.save(user);
        auditRepo.save(new AuditLog(null, jwtService.extractUsername(token),"Created user: "+user.getUsername(),
        		httpRequest.getRemoteAddr(),null));

        return ResponseEntity.ok(user);
    }
    
    @PreAuthorize("hasRole('ADMIN')")
    @PutMapping("/users/{id}")
    public ResponseEntity<?> updateUserRole(@PathVariable Long id,@RequestBody CreateUserRequest request,@CookieValue(name="auth_token",required=false)String token,HttpServletRequest httpRequest){
    	User user=repo.findById(id).orElseThrow(()->new RuntimeException("User not found"));
    	user.setUsername(request.getUsername());
    	repo.save(user);
    	auditRepo.save(new AuditLog(null,jwtService.extractUsername(token),"Updated user role: "+user.getUsername(),httpRequest.getRemoteAddr(),null));
    	return ResponseEntity.ok(user);
    }
    
    @PreAuthorize("hasRole('ADMIN')")
    @DeleteMapping("/users/{id}")
    public ResponseEntity<?>deleteUser(
    		@PathVariable Long id,
    		@CookieValue(name="auth_token",required=false) String token,
    		HttpServletRequest httpRequest){
    	User user=repo.findById(id).orElseThrow(()->new RuntimeException("User not found"));
    	if(user.getUsername().equals(jwtService.extractUsername(token))) {
    		return ResponseEntity.badRequest().body("Admin cannot delete themselves");
    	}
    	accessRepo.deleteByUser(user);
    	repo.delete(user);
    	auditRepo.save(new AuditLog(null,jwtService.extractUsername(token),"Deleted user : "+user.getUsername(),httpRequest.getRemoteAddr(),null));
    	
    	return ResponseEntity.ok(user);
    }
    
    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping("/products")
    public ResponseEntity<?> createProduct(
            @RequestBody ProductRequest request,
            @CookieValue(name = "auth_token", required = false) String token,HttpServletRequest httpRequest) {

//        if (!isAdmin(token)) {
//            return ResponseEntity.status(403).body("Access denied");
//        }

        Product product = new Product();
        product.setName(request.getName());
        product.setPrice(request.getPrice());

        productRepo.save(product);
        auditRepo.save(new AuditLog(null, jwtService.extractUsername(token),"Created product: "+product.getName(),
        		httpRequest.getRemoteAddr(),null));


        return ResponseEntity.ok(product);
    }
    @PreAuthorize("hasRole('ADMIN')")
    @GetMapping("/products")
    public ResponseEntity<?> getAllProducts(
            @CookieValue(name = "auth_token", required = false) String token) {

//        if (!isAdmin(token)) {
//            return ResponseEntity.status(403).body("Access denied");
//        }
        return ResponseEntity.ok(productRepo.findAll());
    }
    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping("/assign-product")
    public ResponseEntity<?> assignProduct(
            @RequestBody AssignProductRequest request,
            @CookieValue(name = "auth_token", required = false) String token,HttpServletRequest httpRequest) {

//        if (!isAdmin(token)) {
//            return ResponseEntity.status(403).body("Access denied");
//        }

        User user = repo.findById(request.getUserId())
                .orElseThrow(() -> new RuntimeException("User not found"));

        Product product = productRepo.findById(request.getProductId())
                .orElseThrow(() -> new EntityNotFoundException("Product not found"));

        UserProductAccess access = new UserProductAccess();
        access.setUser(user);
        access.setProduct(product);
        
        accessRepo.save(access);
        auditRepo.save(new AuditLog(null, jwtService.extractUsername(token),"Assigned product: "+request.getProductId()+"to user"+request.getUserId(),
        		httpRequest.getRemoteAddr(),null));

        return ResponseEntity.ok(Map.of("message","Product assigned successfully"));
    }
}
