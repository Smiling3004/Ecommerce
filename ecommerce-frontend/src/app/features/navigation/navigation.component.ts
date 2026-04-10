import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-navigation',
  standalone: true,
  imports: [CommonModule, MatToolbarModule, MatButtonModule, MatIconModule, MatMenuModule, RouterLink],
  template: `
    <mat-toolbar color="primary" class="toolbar">
      <div class="toolbar-left">
        <button mat-button routerLink="/" class="logo">
          <mat-icon>shopping_cart</mat-icon>
          E-Commerce
        </button>
      </div>

      <div class="toolbar-center">
        <button mat-button routerLink="/products">Products</button>
        
        <!-- Customer-only navigation -->
        <ng-container *ngIf="isCustomer()">
          <button mat-button routerLink="/cart">Cart</button>
          <button mat-button routerLink="/wishlist">Wishlist</button>
        </ng-container>
        
        <!-- Seller-only navigation -->
        <ng-container *ngIf="isSeller()">
          <button mat-button [matMenuTriggerFor]="sellerMenu">Seller</button>
          <mat-menu #sellerMenu="matMenu">
            <button mat-menu-item routerLink="/seller">Dashboard</button>
            <button mat-menu-item routerLink="/seller/catalog">Catalog</button>
            <button mat-menu-item routerLink="/seller/orders">Orders</button>
          </mat-menu>
        </ng-container>
      </div>

      <div class="toolbar-right">
        <ng-container *ngIf="!isAuthenticated(); else authenticatedUser">
          <button mat-button routerLink="/login">Login</button>
          <button mat-raised-button color="accent" routerLink="/register">Register</button>
        </ng-container>

        <ng-template #authenticatedUser>
          <ng-container *ngIf="isCustomer()">
            <button mat-button routerLink="/orders">My Orders</button>
          </ng-container>
          <button mat-button [matMenuTriggerFor]="userMenu">
            <mat-icon>account_circle</mat-icon>
            {{ getCurrentUser()?.username }}
          </button>
          <mat-menu #userMenu="matMenu">
            <button mat-menu-item (click)="logout()">
              <mat-icon>logout</mat-icon>
              Logout
            </button>
          </mat-menu>
        </ng-template>
      </div>
    </mat-toolbar>
  `,
  styles: [`
    .toolbar {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 1000;
    }
    .toolbar-left, .toolbar-center, .toolbar-right {
      display: flex;
      align-items: center;
    }
    .toolbar-left {
      flex: 1;
    }
    .toolbar-center {
      flex: 2;
      justify-content: center;
      gap: 16px;
    }
    .toolbar-right {
      flex: 1;
      justify-content: flex-end;
      gap: 8px;
    }
    .logo {
      font-size: 18px;
      font-weight: bold;
    }
    @media (max-width: 768px) {
      .toolbar-center {
        display: none;
      }
    }
  `]
})
export class NavigationComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

  isAuthenticated(): boolean {
    return this.authService.isAuthenticated();
  }

  isCustomer(): boolean {
    return this.authService.isCustomer();
  }

  isSeller(): boolean {
    return this.authService.isSeller();
  }

  getCurrentUser() {
    return this.authService.getCurrentUser();
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/']);
  }
}
