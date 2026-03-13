import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AdminService, UserResponse } from '../../../services/admin.service';
@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.css']
})
export class UserListComponent implements OnInit {
  users: UserResponse[] = [];
  username = '';
  password = '';
  role = 'USER';
  message = '';
  loading=false;
  constructor(private adminService: AdminService) {}
  ngOnInit(): void {
    this.loadUsers();
  }
  // this.errorMessage=err.error.error;
  loadUsers() {
    this.adminService.getUsers().subscribe({
      next: (res) => {
        this.users = res;
      },
      error: () => {
        this.message = "Failed to load users";
      }
    });
  }
  createUser() {
    if(!this.username||!this.password){
      alert("Username and password required");
      return;
    }
    this.loading=true;
    this.adminService.createUser({
      username: this.username,
      password: this.password,
      role: this.role
    }).subscribe({
      next: () => {
        this.loading=false;
        alert("User created successfully");
        this.username = '';
        this.password = '';
        this.role = 'USER';
        this.loadUsers();
      },
      error: (err) => {
        this.loading=false;
        if(err.error?.error){
          alert(err.error.error);
        }else{
          alert("Failed to create user");
        }
      }
    });
  }
  deleteUser(id: number) {
    if (!confirm("Are you sure you want to delete this user?")) return;
    this.adminService.deleteUser(id).subscribe({
      next: () => {
        this.users=this.users.filter(u=>u.id!==id);
        alert("User is deleted");
        this.loadUsers();
      },
      error:(err)=>{
        
        console.error(err);
        alert("Failed to delete user");
      }
    });
  }
  updateUsername(user: UserResponse) {
    const newusername=prompt("Enter new role (ADMIN or USER)",user.username);
   if (!newusername ) return;
    this.adminService.updateUserUsername(user.id, newusername).subscribe({
      next: () => {
        alert("Username is updated");
        this.loadUsers();
      },
      error:(err)=>{
        console.error(err);
        alert("Update Failed");
      }
    });
  }
}
 