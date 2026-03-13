import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AdminService, UserResponse, ProductResponse } from '../../../services/admin.service';

@Component({
  selector: 'app-assign-product',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './assign-products.component.html',
  styleUrls: ['./assign-products.component.css']
})
export class AssignProductComponent implements OnInit {

  users: UserResponse[] = [];
  products: ProductResponse[] = [];

  selectedUser: number | null = null;
  selectedProduct: number | null = null;

  message = '';

  constructor(private adminService: AdminService) {}

  ngOnInit(): void {
    this.adminService.getUsers().subscribe(res => this.users = res);
    this.adminService.getAllProducts().subscribe(res => this.products = res);
  }

  assign() {
    if (!this.selectedUser || !this.selectedProduct) {
      this.message = 'Please select both user and product';
      return;
    }

    this.adminService.assignProduct({
      userId: this.selectedUser,
      productId: this.selectedProduct
    }).subscribe({
      next: () => {
        this.message = 'Product assigned successfully';
      },
      error: () => {
        this.message = 'Assignment failed';
      }
    });
  }
}