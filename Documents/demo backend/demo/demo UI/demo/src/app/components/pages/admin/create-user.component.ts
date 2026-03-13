import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { Router, RouterLink } from "@angular/router";
import { AdminService } from "../../../services/admin.service";

@Component({
    selector:'app-create-user',
    standalone:true,
    imports:[CommonModule,FormsModule],
    templateUrl:'create-user.component.html',
    styleUrls:['create-user.component.css']
})
export class CreateUserComponent{
    username='';
    password='';
    // role='USER';

    errorMessage='';
    successMessage='';
    loading=false;

    constructor(private adminService: AdminService,private router:Router){}

    createUser(){
        this.errorMessage=this.errorMessage;
        this.successMessage=this.successMessage;
        this.loading=this.loading;

        this.adminService.createUser({
            username:this.username,
            password:this.password
            // role:this.role
        }).subscribe({
            next:()=>{
                this.loading=false;
                this.successMessage='User Created Successfully';

                setTimeout(()=>{
                    this.router.navigate(['/admin/users']);
                },1500);
            },
            error:(err)=>{
                this.loading=false;
                if(err.error?.error){
                    this.errorMessage=err.error.error;
                }
                else{
                    this.errorMessage='Something went wrong';
                }
            }
        });
    }
}