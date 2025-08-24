import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { baseURL } from '../baseUrl';
import { Product } from '../../interfaces/product';

@Injectable({
  providedIn: 'root',
})
export class MainServiceService {
  private readonly _httpclient = inject(HttpClient);
  getProducts(): Observable<any> {
    return this._httpclient.get<Product[]>(`${baseURL}/products`);
  }
  deleteProduct(id: number): Observable<any> {
    return this._httpclient.delete(`${baseURL}/products/${id}`);
  }

  getProductDetails(id: number): Observable<any> {
    return this._httpclient.get<Product>(`${baseURL}/products/${id}`);
  }

  updateProduct(data:Product , id:number) {
    return this._httpclient.put<Product>(`${baseURL}/products/${id}`, data)
  }

  addNewProduct(data: Product) {
    return this._httpclient.post<Product>(`${baseURL}/products`, data);
  }
}
