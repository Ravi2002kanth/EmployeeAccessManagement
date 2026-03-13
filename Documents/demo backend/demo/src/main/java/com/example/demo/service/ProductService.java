package com.example.demo.service;

import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;

import java.util.*;

@Service
public class ProductService {
    @Cacheable(value="products",key="#id")
    public String getProduct(Long id){
        System.out.println("Fetching from the database...");
        return "Product "+id;
    }
}
