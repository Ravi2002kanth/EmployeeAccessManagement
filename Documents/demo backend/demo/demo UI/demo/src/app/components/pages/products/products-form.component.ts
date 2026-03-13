import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AdminService } from '../../../services/admin.service';

@Component({
  selector: 'app-products-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './products-form.component.html',
  styleUrls: ['./products-form.component.css']
})
export class ProductsFormComponent {

  name = '';
  price: number | null = null;
  message = '';
  loading = false;

  constructor(
    private adminService: AdminService,
    private router: Router
  ) {}

  createProduct() {

    this.loading = true;
    this.message = '';

    this.adminService.createProduct({
      name: this.name,
      price: this.price
    }).subscribe({
      next: () => {
        this.router.navigate(['/admin/products']);
      },
      error: () => {
        this.message = 'Failed to create product';
        this.loading = false;
      }
    });
  }
}