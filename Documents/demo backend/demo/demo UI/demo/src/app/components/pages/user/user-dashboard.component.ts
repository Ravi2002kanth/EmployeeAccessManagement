import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../services/auth.service';
import { UserService, ProductResponse } from '../../../services/user.service';

@Component({
  selector: 'app-user-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './user-dashboard.component.html',
  styleUrls: ['./user-dashboard.component.css']
})
export class UserDashboardComponent implements OnInit {

  username = '';
  role = '';
  productCount = 0;

  constructor(
    private authService: AuthService,
    private userService: UserService
  ) {}

  ngOnInit(): void {

    // 🔥 Subscribe to reactive user state
    this.authService.user$.subscribe(user => {
      if (user) {
        this.username = user.username;
        this.role = user.role;
      }
    });

    // 🔥 Load assigned products
    this.userService.getMyProducts().subscribe({
      next: (res: ProductResponse[]) => {
        this.productCount = res.length;
      }
    });

  }
}