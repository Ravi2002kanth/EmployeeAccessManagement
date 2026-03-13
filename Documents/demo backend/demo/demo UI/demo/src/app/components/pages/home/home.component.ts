import { Component } from '@angular/core';
import { AuthService } from '../../../services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  templateUrl: './home.component.html',
  imports:[CommonModule],
  styleUrls: ['./home.component.css']
})
export class HomeComponent {

  user: any = null;

  constructor(private authService: AuthService) {}

  ngOnInit() {
    this.authService.loadUser().subscribe({
      next: (res) => this.user = res,
      error: () => this.user = null
    });
  }
}

