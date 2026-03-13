import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';

export interface UserResponse {
  id: number;
  username: string;
  role: string;
}
export interface ProductResponse {
  id: number;
  name: string;
  price: number;
}

@Injectable({ providedIn: 'root' })
export class AdminService {

  private apiUrl = `${environment.apiUrl}/admin`;

  constructor(private http: HttpClient) {}
  createUser(data:any) {
    return this.http.post(
      `${this.apiUrl}/create-user`,
      data,
      { withCredentials: true }
    );
  }

  getAllProducts(): Observable<ProductResponse[]> {
    return this.http.get<ProductResponse[]>(
      `${this.apiUrl}/products`,
      { withCredentials: true }
    );
  }

  createProduct(data: {
    name: string;
    price: number | null;
  }) {
    return this.http.post(
      `${this.apiUrl}/products`,
      data,
      { withCredentials: true }
    );
  }

  assignProduct(data: {
    userId: number | null;
    productId: number | null;
  }) {
    return this.http.post(
      `${this.apiUrl}/assign-product`,
      data,
      { withCredentials: true }
    );
  }
  getUsers(){
    return this.http.get<UserResponse[]>(
      `${this.apiUrl}/users`,
      {withCredentials: true}
    );
  }
  deleteUser(id:number){
    return this.http.delete(
      `${this.apiUrl}/users/${id}`,
      {withCredentials:true}
    );
  }
  updateUserUsername(id:number,username:string){
    return this.http.put(
      `${this.apiUrl}/users/${id}`,
      {username:username},
      {withCredentials:true}
    );
  }
}