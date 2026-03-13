package com.example.demo.dto;

public class ProductRequest {

    private String name;
    private Double price;

    public ProductRequest() {}

    public String getName() {
        return name;
    }

    public Double getPrice() {
        return price;
    }

    public void setName(String name) {
        this.name = name;
    }

    public void setPrice(Double price) {
        this.price = price;
    }
}
