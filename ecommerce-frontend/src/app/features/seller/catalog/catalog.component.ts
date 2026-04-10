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
  selector: 'app-catalog',
  standalone: true,
  imports: [CommonModule, RouterLink, MatCardModule, MatButtonModule, MatIconModule, MatSidenavModule, MatListModule, MatToolbarModule, NavigationComponent],
  template: `
    <app-navigation></app-navigation>
    
    <div class="catalog-container">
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
          <div class="catalog-content">
            <h1>Product Catalog</h1>
            <p class="catalog-description">Select a category to manage your products or add new ones.</p>
            
            <div class="categories-grid">
              <mat-card class="category-card" [routerLink]="['/seller/catalog', 'electronics']">
                <mat-card-content>
                  <mat-icon class="category-icon">phone_android</mat-icon>
                  <h3>Electronics</h3>
                  <p>Gadgets, devices, and tech accessories</p>
                  <button mat-raised-button color="primary" class="add-button">
                    <mat-icon>add</mat-icon>
                    Add Product
                  </button>
                </mat-card-content>
              </mat-card>

              <mat-card class="category-card" [routerLink]="['/seller/catalog', 'clothing']">
                <mat-card-content>
                  <mat-icon class="category-icon">checkroom</mat-icon>
                  <h3>Clothing</h3>
                  <p>Fashion and apparel for all ages</p>
                  <button mat-raised-button color="primary" class="add-button">
                    <mat-icon>add</mat-icon>
                    Add Product
                  </button>
                </mat-card-content>
              </mat-card>

              <mat-card class="category-card" [routerLink]="['/seller/catalog', 'books']">
                <mat-card-content>
                  <mat-icon class="category-icon">book</mat-icon>
                  <h3>Books</h3>
                  <p>Literature, education, and entertainment</p>
                  <button mat-raised-button color="primary" class="add-button">
                    <mat-icon>add</mat-icon>
                    Add Product
                  </button>
                </mat-card-content>
              </mat-card>

              <mat-card class="category-card" [routerLink]="['/seller/catalog', 'home']">
                <mat-card-content>
                  <mat-icon class="category-icon">home</mat-icon>
                  <h3>Home & Garden</h3>
                  <p>Furniture, decor, and outdoor items</p>
                  <button mat-raised-button color="primary" class="add-button">
                    <mat-icon>add</mat-icon>
                    Add Product
                  </button>
                </mat-card-content>
              </mat-card>

              <mat-card class="category-card" [routerLink]="['/seller/catalog', 'sports']">
                <mat-card-content>
                  <mat-icon class="category-icon">sports_soccer</mat-icon>
                  <h3>Sports & Outdoors</h3>
                  <p>Equipment, gear, and outdoor activities</p>
                  <button mat-raised-button color="primary" class="add-button">
                    <mat-icon>add</mat-icon>
                    Add Product
                  </button>
                </mat-card-content>
              </mat-card>

              <mat-card class="category-card" [routerLink]="['/seller/catalog', 'beauty']">
                <mat-card-content>
                  <mat-icon class="category-icon">face</mat-icon>
                  <h3>Beauty & Health</h3>
                  <p>Cosmetics, skincare, and wellness</p>
                  <button mat-raised-button color="primary" class="add-button">
                    <mat-icon>add</mat-icon>
                    Add Product
                  </button>
                </mat-card-content>
              </mat-card>
            </div>
          </div>
        </mat-sidenav-content>
      </mat-sidenav-container>
    </div>
  `,
  styles: [`
    .catalog-container {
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
    
    .catalog-content {
      max-width: 1200px;
      margin: 0 auto;
    }
    
    .catalog-content h1 {
      margin-bottom: 10px;
      color: #333;
      font-size: 2rem;
    }
    
    .catalog-description {
      margin-bottom: 30px;
      color: #666;
      font-size: 1.1rem;
    }
    
    .categories-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 20px;
    }
    
    .category-card {
      cursor: pointer;
      transition: transform 0.2s, box-shadow 0.2s;
      text-align: center;
    }
    
    .category-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 8px 25px rgba(0,0,0,0.15);
    }
    
    .category-icon {
      font-size: 64px;
      width: 64px;
      height: 64px;
      color: #1976d2;
      margin-bottom: 16px;
    }
    
    .category-card h3 {
      margin: 16px 0 8px 0;
      color: #333;
      font-size: 1.5rem;
    }
    
    .category-card p {
      color: #666;
      margin-bottom: 20px;
      line-height: 1.5;
    }
    
    .add-button {
      margin-top: 8px;
    }
    
    .add-button mat-icon {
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
      
      .categories-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class CatalogComponent implements OnInit {
  ngOnInit(): void {
    // Component initialization
  }
}
