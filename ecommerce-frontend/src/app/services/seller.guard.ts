import { Injectable, inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class SellerGuard {
  private authService = inject(AuthService);
  private router = inject(Router);

  canActivate(): boolean {
    if (this.authService.isAuthenticated() && this.authService.isSeller()) {
      return true;
    }
    
    if (!this.authService.isAuthenticated()) {
      this.router.navigate(['/login']);
    } else {
      this.router.navigate(['/']);
    }
    return false;
  }
}

export const sellerGuard: CanActivateFn = (route, state) => {
  const guard = inject(SellerGuard);
  return guard.canActivate();
};
