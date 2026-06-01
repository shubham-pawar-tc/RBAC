import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import {FormControl, FormsModule} from "@angular/forms";
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  email = '';
  password = '';

  constructor(
    private auth: AuthService,
    private router: Router
  ) { }

  login() {

    this.auth.login({

      email: this.email,
      password: this.password

    }).subscribe((res: any) => {

      localStorage.setItem(
        'token',
        res.token
      );

      localStorage.setItem(
        'role',
        res.role
      );

      this.auth.startAutoLogout();

      if (res.role === 'manager') {

        this.router.navigate([
          '/manager'
        ]);

      } else {

        this.router.navigate([
          '/employee'
        ]);

      }

    });

  }
}
