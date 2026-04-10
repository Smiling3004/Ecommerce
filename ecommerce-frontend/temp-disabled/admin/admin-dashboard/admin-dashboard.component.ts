import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ApiService } from '../../../services/api.service';
import { Product } from '../../../models/product.model';
import { Order } from '../../../models/order.model';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule, MatGridListModule],
  template: `
    <div class="admin-dashboard">
      <div class="dashboard-header">
        <h1>Admin Dashboard</h1>
        <p>Manage your e-commerce platform</p>
      </div>

      <div class="dashboard-stats">
        <mat-grid-list cols="3" rowHeight="120px" gutterSize="16px">
          <mat-grid-tile>
            <mat-card class="stat-card">
              <mat-card-content>
                <div class="stat-content">
                  <mat-icon class="stat-icon">inventory</mat-icon>
                  <div class="stat-details">
                    <h3>{{ totalProducts }}</h3>
                    <p>Total Products</p>
                  </div>
                </div>
              </mat-card-content>
            </mat-card>
          </mat-grid-tile>

          <mat-grid-tile>
            <mat-card class="stat-card">
              <mat-card-content>
                <div class="stat-content">
                  <mat-icon class="stat-icon">shopping_cart</mat-icon>
                  <div class="stat-details">
                    <h3>{{ totalOrders }}</h3>
                    <p>Total Orders</p>
                  </div>
                </div>
              </mat-card-content>
            </mat-card>
          </mat-grid-tile>

          <mat-grid-tile>
            <mat-card class="stat-card">
              <mat-card-content>
                <div class="stat-content">
                  <mat-icon class="stat-icon">pending</mat-icon>
                  <div class="stat-details">
                    <h3>{{ pendingOrders }}</h3>
                    <p>Pending Orders</p>
                  </div>
                </div>
              </mat-card-content>
            </mat-card>
          </mat-grid-tile>
        </mat-grid-list>
      </div>

      <div class="dashboard-actions">
        <mat-card class="action-card">
          <mat-card-header>
            <mat-card-title>Quick Actions</mat-card-title>
          </mat-card-header>
          <mat-card-content>
            <div class="action-buttons">
              <button mat-raised-button color="primary" (click)="navigateToProducts()">
                <mat-icon>add</mat-icon>
                Manage Products
              </button>
              <button mat-raised-button color="accent" (click)="navigateToOrders()">
                <mat-icon>list</mat-icon>
                Manage Orders
              </button>
              <button mat-raised-button color="warn" (click)="navigateToCustomers()">
                <mat-icon>people</mat-icon>
                Manage Customers
              </button>
            </div>
          </mat-card-content>
        </mat-card>
      </div>

      <div class="recent-section">
        <mat-card class="recent-card">
          <mat-card-header>
            <mat-card-title>Recent Orders</mat-card-title>
          </mat-card-header>
          <mat-card-content>
            <div class="recent-orders">
              <div *ngFor="let order of recentOrders" class="order-item">
                <div class="order-info">
                  <h4>Order #{{ order.orderNumber }}</h4>
                  <p>Status: {{ order.status }}</p>
                  <p>Total: ${{ order.totalAmount }}</p>
                  <p>Date: {{ order.orderDate | date }}</p>
                </div>
                <div class="order-actions">
                  <button mat-button color="primary" (click)="viewOrder(order.id)">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          </mat-card-content>
        </mat-card>
      </div>

      <div class="recent-section">
        <mat-card class="recent-card">
          <mat-card-header>
            <mat-card-title>Low Stock Products</mat-card-title>
          </mat-card-header>
          <mat-card-content>
            <div class="low-stock-products">
              <div *ngFor="let product of lowStockProducts" class="product-item">
                <div class="product-info">
                  <h4>{{ product.name }}</h4>
                  <p>Stock: {{ product.stockQuantity }}</p>
                  <p>Category: {{ product.category }}</p>
                </div>
                <div class="product-actions">
                  <button mat-button color="warn" (click)="updateStock(product.id)">
                    Update Stock
                  </button>
                </div>
              </div>
            </div>
          </mat-card-content>
        </mat-card>
      </div>
    </div>
  `,
  styles: [`
    .admin-dashboard {
      padding: 20px;
      background-color: #f5f5f5;
      min-height: 100vh;
    }
    .dashboard-header {
      text-align: center;
      margin-bottom: 30px;
    }
    .dashboard-header h1 {
      color: #333;
      margin-bottom: 10px;
    }
    .dashboard-stats {
      margin-bottom: 30px;
    }
    .stat-card {
      width: 100%;
      height: 100%;
    }
    .stat-content {
      display: flex;
      align-items: center;
      justify-content: center;
      height: 100%;
    }
    .stat-icon {
      font-size: 48px;
      width: 48px;
      height: 48px;
      color: #1976d2;
      margin-right: 16px;
    }
    .stat-details h3 {
      margin: 0;
      font-size: 24px;
      color: #333;
    }
    .stat-details p {
      margin: 5px 0 0 0;
      color: #666;
    }
    .dashboard-actions {
      margin-bottom: 30px;
    }
    .action-card {
      width: 100%;
    }
    .action-buttons {
      display: flex;
      gap: 16px;
      flex-wrap: wrap;
    }
    .action-buttons button {
      min-width: 200px;
    }
    .recent-section {
      margin-bottom: 30px;
    }
    .recent-card {
      width: 100%;
    }
    .order-item, .product-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 15px 0;
      border-bottom: 1px solid #eee;
    }
    .order-item:last-child, .product-item:last-child {
      border-bottom: none;
    }
    .order-info h4, .product-info h4 {
      margin: 0 0 5px 0;
      color: #333;
    }
    .order-info p, .product-info p {
      margin: 2px 0;
      color: #666;
    }
    .order-actions, .product-actions {
      display: flex;
      gap: 8px;
    }
  `]
})
export class AdminDashboardComponent implements OnInit {
  private apiService = inject(ApiService);
  private router = inject(Router);
  private snackBar = inject(MatSnackBar);

  totalProducts = 0;
  totalOrders = 0;
  pendingOrders = 0;
  recentOrders: Order[] = [];
  lowStockProducts: Product[] = [];

  ngOnInit(): void {
    this.loadDashboardData();
  }

  loadDashboardData(): void {
    // Load products
    this.apiService.getAllProducts().subscribe({
      next: (products) => {
        this.totalProducts = products.length;
        this.lowStockProducts = products.filter(p => (p.stockQuantity || 0) < 10);
      },
      error: (error) => {
        this.snackBar.open('Failed to load products', 'Close', { duration: 3000 });
      }
    });

    // Load orders (this would need to be implemented in ApiService)
    // For now, using mock data
    this.totalOrders = 25;
    this.pendingOrders = 5;
    this.recentOrders = [
      {
        id: 1,
        orderNumber: 'ORD-001',
        status: 'PENDING',
        totalAmount: 299.99,
        orderDate: new Date(),
        user: null,
        orderItems: [],
        createdAt: new Date(),
        updatedAt: new Date()
      } as Order
    ];
  }

  navigateToProducts(): void {
    this.router.navigate(['/admin/products']);
  }

  navigateToOrders(): void {
    this.router.navigate(['/admin/orders']);
  }

  navigateToCustomers(): void {
    this.router.navigate(['/admin/customers']);
  }

  viewOrder(orderId: number): void {
    this.router.navigate(['/orders', orderId]);
  }

  updateStock(productId: number): void {
    this.router.navigate(['/admin/products', productId, 'stock']);
  }
}
