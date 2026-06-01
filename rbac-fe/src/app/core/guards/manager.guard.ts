import { CanActivateFn } from '@angular/router';

export const managerGuard: CanActivateFn = (route, state) => {
   return localStorage.getItem(
  'role'
 ) === 'manager';
};
