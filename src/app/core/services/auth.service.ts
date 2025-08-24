import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Login } from '../../interfaces/login';
import { baseURL } from '../baseUrl';


@Injectable({
  providedIn: 'root'
})
export class AuthService {
  constructor(private _httpclient: HttpClient) { }
  PostLogin(data: Login): Observable<any> {
    return this._httpclient.post(`${baseURL}/auth/login`,
      JSON.stringify(data),
      {
        headers: { 'Content-Type': 'application/json' },
      }
    )
  }
}
