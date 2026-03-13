package com.example.demo.dto;

public class UpdateUserRoleRequest {
	private String role;
	private String username;
	public String getRole() {
		return role;
	}
	public String getUsername() {
		return username;
	}
	public void setUsername(String username) {
		this.username=username;
	}
}
