import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatToolbarModule } from '@angular/material/toolbar';
import { NavigationComponent } from '../../navigation/navigation.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, MatCardModule, MatButtonModule, MatIconModule, MatSidenavModule, MatListModule, MatToolbarModule, NavigationComponent],
  template: `
    <app-navigation></app-navigation>
    
    <div class="dashboard-container">
      <mat-sidenav-container class="sidenav-container">
        <mat-sidenav #drawer class="sidenav" fixedInViewport
                     [attr.role]="'navigation'"
                     [mode]="'side'"
                     [opened]="true">
          <mat-toolbar class="sidenav-toolbar">
            <span>Seller Menu</span>
          </mat-toolbar>
          <mat-nav-list>
            <a mat-list-item routerLink="/seller" routerLinkActive="active-link">
              <mat-icon matListItemIcon>dashboard</mat-icon>
              <span matListItemTitle>Dashboard</span>
            </a>
            <a mat-list-item routerLink="/seller/catalog" routerLinkActive="active-link">
              <mat-icon matListItemIcon>category</mat-icon>
              <span matListItemTitle>Catalog</span>
            </a>
            <a mat-list-item routerLink="/seller/orders" routerLinkActive="active-link">
              <mat-icon matListItemIcon>receipt</mat-icon>
              <span matListItemTitle>Orders</span>
            </a>
          </mat-nav-list>
        </mat-sidenav>
        
        <mat-sidenav-content class="sidenav-content">
          <div class="dashboard-content">
            <h1>Seller Dashboard</h1>
            
            <div class="stats-grid">
              <mat-card class="stat-card">
                <mat-card-content>
                  <div class="stat-content">
                    <mat-icon class="stat-icon">inventory</mat-icon>
                    <div class="stat-info">
                      <h3>{{ totalProducts }}</h3>
                      <p>Total Products</p>
                    </div>
                  </div>
                </mat-card-content>
              </mat-card>
              
              <mat-card class="stat-card">
                <mat-card-content>
                  <div class="stat-content">
                    <mat-icon class="stat-icon">receipt</mat-icon>
                    <div class="stat-info">
                      <h3>{{ totalOrders }}</h3>
                      <p>Total Orders</p>
                    </div>
                  </div>
                </mat-card-content>
              </mat-card>
              
              <mat-card class="stat-card">
                <mat-card-content>
                  <div class="stat-content">
                    <mat-icon class="stat-icon">attach_money</mat-icon>
                    <div class="stat-info">
                      <h3>{{ totalRevenue | currency }}</h3>
                      <p>Total Revenue</p>
                    </div>
                  </div>
                </mat-card-content>
              </mat-card>
            </div>
            
            <div class="quick-actions">
              <h2>Quick Actions</h2>
              <div class="actions-grid">
                <button mat-raised-button color="primary" routerLink="/seller/catalog">
                  <mat-icon>add</mat-icon>
                  Add New Product
                </button>
                <button mat-raised-button color="accent" routerLink="/seller/orders">
                  <mat-icon>visibility</mat-icon>
                  View Orders
                </button>
                <button mat-raised-button color="warn" routerLink="/seller/catalog">
                  <mat-icon>edit</mat-icon>
                  Manage Products
                </button>
              </div>
            </div>
          </div>
        </mat-sidenav-content>
      </mat-sidenav-container>
    </div>
  `,
  styles: [`
    .dashboard-container {
      padding-top: 64px;
      height: calc(100vh - 64px);
    }
    
    .sidenav-container {
      height: 100%;
    }
    
    .sidenav {
      width: 250px;
      background-color: #fafafa;
    }
    
    .sidenav-toolbar {
      background-color: #1976d2;
      color: white;
      font-weight: 500;
    }
    
    .sidenav-content {
      background-color: #f5f5f5;
      padding: 20px;
    }
    
    .dashboard-content {
      max-width: 1200px;
      margin: 0 auto;
    }
    
    .dashboard-content h1 {
      margin-bottom: 30px;
      color: #333;
      font-size: 2rem;
    }
    
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 20px;
      margin-bottom: 40px;
    }
    
    .stat-card {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
    }
    
    .stat-content {
      display: flex;
      align-items: center;
      gap: 16px;
    }
    
    .stat-icon {
      font-size: 48px;
      width: 48px;
      height: 48px;
    }
    
    .stat-info h3 {
      margin: 0;
      font-size: 2rem;
      font-weight: 300;
    }
    
    .stat-info p {
      margin: 0;
      opacity: 0.9;
    }
    
    .quick-actions {
      background: white;
      padding: 30px;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }
    
    .quick-actions h2 {
      margin-bottom: 20px;
      color: #333;
    }
    
    .actions-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 16px;
    }
    
    .actions-grid button {
      padding: 16px;
      font-size: 1rem;
    }
    
    .actions-grid mat-icon {
      margin-right: 8px;
    }
    
    .active-link {
      background-color: rgba(25, 118, 210, 0.1);
      color: #1976d2;
    }
    
    @media (max-width: 768px) {
      .sidenav {
        width: 200px;
      }
      
      .stats-grid {
        grid-template-columns: 1fr;
      }
      
      .actions-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class DashboardComponent implements OnInit {
  totalProducts = 0;
  totalOrders = 0;
  totalRevenue = 0;

  ngOnInit(): void {
    this.loadDashboardStats();
  }

  loadDashboardStats(): void {
    // This would call the seller service to load dashboard statistics
    // For now, using mock data
    this.totalProducts = 25;
    this.totalOrders = 150;
    this.totalRevenue = 12500.50;
  }
}
