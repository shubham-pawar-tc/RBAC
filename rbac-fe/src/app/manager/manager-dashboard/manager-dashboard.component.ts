import { Component } from '@angular/core';
import { AuthService } from '../../core/services/auth.service';
@Component({
  selector: 'app-manager-dashboard',
  standalone: true,
  imports: [],
  templateUrl: './manager-dashboard.component.html',
  styleUrl: './manager-dashboard.component.css'
})
export class ManagerDashboardComponent {
  constructor(
    private auth: AuthService
  ) { }

    logout() {
    this.auth.logout();
  }

}
