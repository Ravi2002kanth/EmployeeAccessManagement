import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  username = '';
  password = '';
  errorMessage = '';
  loading = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

 
  login(): void {

  this.errorMessage = '';
  this.loading = true;

  this.authService.login({
    username: this.username,
    password: this.password
  }).subscribe({

    next: () => {

      // 🔥 Load user after login (this sets reactive state automatically)
      this.authService.loadUser().subscribe({

        next: (user) => {

          this.loading = false;

          if (user.role === 'ADMIN') {
            this.router.navigate(['/admin']);
          } else {
            this.router.navigate(['/dashboard']);
          }

        },

        error: () => {
          this.loading = false;
          this.errorMessage = 'Authentication failed';
        }

      });

    },

    error: (err) => {
      this.loading = false;
      if(err.status===429){
        this.errorMessage=err.error?.error || 'Too many login attempts. Try again Later.';
        return;
      }
      if(err.status===401){
      this.errorMessage = 'Invalid username or password';
      return;
      }
      this.errorMessage='Something went wrong';
    }

  });

}
}



