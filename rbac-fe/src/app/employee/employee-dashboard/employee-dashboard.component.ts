import { Component } from '@angular/core';
import { AuthService } from '../../core/services/auth.service';
@Component({
  selector: 'app-employee-dashboard',
  standalone: true,
  imports: [],
  templateUrl: './employee-dashboard.component.html',
  styleUrl: './employee-dashboard.component.css'
})
export class EmployeeDashboardComponent {
  constructor(
    private auth: AuthService
  ) { }

  logout() {
    this.auth.logout();
  }

}
