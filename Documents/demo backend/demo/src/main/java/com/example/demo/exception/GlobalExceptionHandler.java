package com.example.demo.exception;

import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(DataIntegrityViolationException.class)
    public ResponseEntity<?> handleDuplicateUsername(DataIntegrityViolationException ex) {

        return ResponseEntity
                .badRequest()
                .body(Map.of(
                        "error", "Username already exists"
                ));
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<?> handleGeneralException(Exception ex) {

        return ResponseEntity
                .status(500)
                .body(Map.of(
                        "error", "Something went wrong"
                ));
    }
}