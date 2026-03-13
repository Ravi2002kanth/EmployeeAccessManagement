package com.example.demo.dto;

public class AssignProductRequest {

    private Long userId;
    private Long productId;

    public AssignProductRequest() {}

    public Long getUserId() {
        return userId;
    }

    public Long getProductId() {
        return productId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public void setProductId(Long productId) {
        this.productId = productId;
    }
}
