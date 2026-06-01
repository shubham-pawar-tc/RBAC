import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [FormsModule ],
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.css'
})
export class SignupComponent {
  name = '';
  email = '';
  password = '';
  role = 'employee';

  constructor(
    private auth: AuthService,
    private router: Router
  ) { }

  signup() {

    this.auth.signup({

      name: this.name,
      email: this.email,
      password: this.password,
      role: this.role

    }).subscribe(() => {

      this.router.navigate([
        '/login'
      ]);

    });

  }
}
