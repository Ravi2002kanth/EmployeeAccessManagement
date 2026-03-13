import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AdminService } from '../../../services/admin.service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink
  ],
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.css']
})
export class AdminDashboardComponent {

  username = '';
  password = '';
  role = 'USER';
  message = '';
  loading = false;

  constructor(private adminService: AdminService) {}

  createUser(): void {

    this.loading = true;
    this.message = '';

    this.adminService.createUser({
      username: this.username,
      password: this.password,
      // role: this.role
    }).subscribe({

      next: () => {
        this.message = 'User created successfully';
        this.username = '';
        this.password = '';
        this.role = 'USER';
        this.loading = false;
      },

      error: (err: any) => {
        this.message = err?.error || 'Failed to create user';
        this.loading = false;
      }

    });
  }
}
