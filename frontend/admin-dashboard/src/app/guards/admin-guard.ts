import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

export const adminGuard: CanActivateFn = () => {
  const router = inject(Router);
  const role = localStorage.getItem('role');

  if (role === 'admin') {
    return true;
  } else {
    alert("Access Denied - Admins Only");
    router.navigate(['/dashboard']);
    return false;
  }
};
