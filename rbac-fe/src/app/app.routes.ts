import { Routes } from '@angular/router';
import { EmployeeDashboardComponent } from './employee/employee-dashboard/employee-dashboard.component';
import { ManagerDashboardComponent } from './manager/manager-dashboard/manager-dashboard.component';
import { SignupComponent } from './auth/signup/signup.component';
import { LoginComponent } from './auth/login/login.component';
import { authGuard } from './core/guards/auth.guard';
import { employeeGuard } from './core/guards/employee.guard';
import { managerGuard } from './core/guards/manager.guard';
export const routes: Routes = [
    {
        path: '', component: LoginComponent
    },

    {
        path: 'login',
        component: LoginComponent
    },

    {
        path: 'signup',
        component: SignupComponent
    },

    {
        path: 'employee',
        component:
            EmployeeDashboardComponent,
        canActivate: [
            authGuard,
            employeeGuard
        ]
    },

    {
        path: 'manager',
        component:
            ManagerDashboardComponent,
        canActivate: [
            authGuard,
            managerGuard
        ]
    }

];
