package com.example.demo.entity;

import java.time.LocalDateTime;

import jakarta.persistence.*;

@Entity
@Table(name="audit_log")
public class AuditLog {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;
	private String username;
	private String action;
	private String ipAddress;
	@Column(nullable=false,updatable=false)
	private LocalDateTime timestamp;
	
	public AuditLog() {
		
	}

	public AuditLog(Long id, String username, String action, String ipAddress, LocalDateTime timestamp) {
		super();
		this.id = id;
		this.username = username;
		this.action = action;
		this.ipAddress = ipAddress;
		this.timestamp = timestamp;
	}
	@PrePersist
	protected void onCreate() {
		this.timestamp=LocalDateTime.now();
	}
	
}
