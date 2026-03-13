package com.example.demo.dto;

import java.time.LocalDateTime;

import jakarta.persistence.Column;

public class AuditLog {
	private String username;
	private String action;
	private String ipAddress;
	private LocalDateTime timestamp;
	public AuditLog(String username, String action, String ipAddress, LocalDateTime timestamp) {
		super();
		this.username = username;
		this.action = action;
		this.ipAddress = ipAddress;
		this.timestamp = timestamp;
	}
	public String getUsername() {
		return username;
	}
	public void setUsername(String username) {
		this.username = username;
	}
	public String getAction() {
		return action;
	}
	public void setAction(String action) {
		this.action = action;
	}
	public String getIpAddress() {
		return ipAddress;
	}
	public void setIpAddress(String ipAddress) {
		this.ipAddress = ipAddress;
	}
	public LocalDateTime getTimestamp() {
		return timestamp;
	}
	public void setTimestamp(LocalDateTime timestamp) {
		this.timestamp = timestamp;
	}
}
