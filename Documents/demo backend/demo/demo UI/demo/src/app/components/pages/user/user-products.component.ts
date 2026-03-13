import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserService } from '../../../services/user.service';

@Component({
  selector: 'app-user-products',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './user-products.component.html',
  styleUrls: ['./user-products.component.css']
})
export class UserProductsComponent implements OnInit {

  products: any[] = [];
  loading = true;
  message = '';

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.userService.getMyProducts().subscribe({
      next: (res: any) => {
        this.products = res;
        this.loading = false;
      },
      error: () => {
        this.message = 'Failed to load products';
        this.loading = false;
      }
    });
  }
}