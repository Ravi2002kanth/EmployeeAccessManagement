import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../services/auth.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {

  username = '';
  password = '';
  message = '';
  errorMessage='';
  loading=true;
  successMessage='';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  register(): void {

  this.errorMessage = '';
  this.loading = true;

  this.authService.register({
    username: this.username,
    password: this.password
  }).subscribe({

    next: () => {
      this.loading = false;
      this.successMessage = 'Registration successful. Please login.';
      this.username = '';
      this.password = '';
    },

  error: (err) => {
  this.loading = false;
  this.errorMessage = err.error?.error || 'Registration failed';
}

  });
}
}
