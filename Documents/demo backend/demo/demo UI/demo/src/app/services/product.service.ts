import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ProductService {

  private apiUrl = `${environment.apiUrl}/products`;

  constructor(private http: HttpClient) {}

  // GET ALL PRODUCTS
  getProducts(): Observable<any> {
    return this.http.get(this.apiUrl);
  }

  // ADD PRODUCT
  addProduct(product: any): Observable<any> {
    return this.http.post(this.apiUrl, product);
  }

  // DELETE PRODUCT
  deleteProduct(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  // UPDATE PRODUCT
  updateProduct(id: number, product: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, product);
  }
}
