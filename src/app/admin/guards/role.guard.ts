import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class RoleGuard implements CanActivate {
  constructor(private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot): boolean {
    const role = localStorage.getItem('role'); // Récupère le rôle depuis le localStorage
    const requiredRole = route.data['role']; // Récupère le rôle requis depuis la configuration de la route

    if (role === requiredRole) {
      return true; // Accès autorisé si les rôles correspondent
    } else {
      console.warn(
        `Accès refusé : rôle requis (${requiredRole}), rôle actuel (${role})`
      );
      this.router.navigate(['/']); // Redirige vers une page par défaut
      return false;
    }
  }
}

// import { Injectable } from '@angular/core';
// import { ActivatedRouteSnapshot, CanActivate, Router } from '@angular/router';
// import jwtDecode from 'jwt-decode';

// @Injectable({
//   providedIn: 'root',
// })
// export class RoleGuard implements CanActivate {
//   constructor(private router: Router) {}

//   canActivate(route: ActivatedRouteSnapshot): boolean {
//     const token = localStorage.getItem('token');
//     if (!token) {
//       this.router.navigate(['login']);
//       return false;
//     }

//     const decoded: any = jwtDecode(token);
//     const requiredRole = route.data['role'];

//     if (decoded.role === requiredRole) {
//       return true;
//     }

//     // Si le rôle ne correspond pas, redirigez vers une page par défaut
//     this.router.navigate(['/']);
//     return false;
//   }
// }
