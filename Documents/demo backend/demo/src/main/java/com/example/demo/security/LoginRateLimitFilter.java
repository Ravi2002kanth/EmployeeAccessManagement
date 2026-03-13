package com.example.demo.security;

import io.github.bucket4j.*;

import jakarta.servlet.FilterChain;

import jakarta.servlet.ServletException;

import jakarta.servlet.http.HttpServletRequest;

import jakarta.servlet.http.HttpServletResponse;

import org.springframework.stereotype.Component;

import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;

import java.time.Duration;

import java.util.Map;

import java.util.concurrent.ConcurrentHashMap;

@Component

public class LoginRateLimitFilter extends OncePerRequestFilter {

    private final Map<String, Bucket> cache = new ConcurrentHashMap<>();

    private Bucket createBucket() {

        Bandwidth limit = Bandwidth.classic(

                5, // 5 requests

                Refill.intervally(5, Duration.ofMinutes(1)) // per minute

        );

        return Bucket.builder()

                .addLimit(limit)

                .build();

    }

    @Override

    protected void doFilterInternal(HttpServletRequest request,

                                    HttpServletResponse response,

                                    FilterChain filterChain)

            throws ServletException, IOException {

        if ("/api/auth/login".equals(request.getServletPath())) {

            String ip = request.getRemoteAddr();

            Bucket bucket = cache.computeIfAbsent(ip, k -> createBucket());

            if (!bucket.tryConsume(1)) {

                response.setStatus(429);

                response.setContentType("application/json");

                response.getWriter().write(

                        "{\"error\":\"Too many login attempts. Try again later.\"}"

                );

                return;

            }

        }

        filterChain.doFilter(request, response);

    }

}
 