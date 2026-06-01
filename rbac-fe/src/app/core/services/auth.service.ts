import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private http: HttpClient) { }


  signup(data: any) {
    return this.http.post(
      `${environment.apiUrl}/signup`,
      data
    );
  }

  login(data: any) {
    return this.http.post(
      `${environment.apiUrl}/login`,
      data
    );
  }

  logout() {

    localStorage.clear();

    window.location.href = '/login';

  }

  getToken() {
    return localStorage.getItem('token');
  }

  getRole() {
    return localStorage.getItem('role');
  }

  isLoggedIn() {
    return !!this.getToken();
  }

  startAutoLogout() {

    setTimeout(() => {

      this.logout();

    }, 15 * 60 * 1000);

  }
}
