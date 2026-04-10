import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatTableModule } from '@angular/material/table';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatChipsModule } from '@angular/material/chips';
import { NavigationComponent } from '../../navigation/navigation.component';
import { Order } from '../../../models/order.model';

@Component({
  selector: 'app-seller-orders',
  standalone: true,
  imports: [
    CommonModule, RouterLink, MatCardModule, MatButtonModule, MatIconModule, 
    MatSidenavModule, MatListModule, MatToolbarModule, MatTableModule, 
    MatExpansionModule, MatChipsModule, NavigationComponent
  ],
  template: `
    <app-navigation></app-navigation>
    
    <div class="orders-container">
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
          <div class="orders-content">
            <h1>Received Orders</h1>
            
            <mat-card class="orders-card">
              <mat-card-content>
                <div *ngIf="orders.length === 0" class="no-orders">
                  <mat-icon class="no-orders-icon">receipt</mat-icon>
                  <h3>No orders received yet</h3>
                  <p>Orders from customers will appear here once they start shopping.</p>
                </div>
                
                <div *ngIf="orders.length > 0">
                  <mat-accordion>
                    <mat-expansion-panel *ngFor="let order of orders" class="order-panel">
                      <mat-expansion-panel-header>
                        <mat-panel-title>
                          Order #{{ order.id }} - {{ order.orderDate | date:'medium' }}
                        </mat-panel-title>
                        <mat-panel-description>
                          <mat-chip [color]="getStatusColor(order.status!)" selected>
                            {{ order.status }}
                          </mat-chip>
                          <span class="order-total">Total: {{ order.totalAmount | currency }}</span>
                        </mat-panel-description>
                      </mat-expansion-panel-header>
                      
                      <div class="order-details">
                        <div class="customer-info">
                          <h4>Customer Information</h4>
                          <p><strong>Customer ID:</strong> {{ order.customerId }}</p>
                          <p><strong>Order Date:</strong> {{ order.orderDate | date:'fullDate' }}</p>
                          <p><strong>Status:</strong> 
                            <mat-chip [color]="getStatusColor(order.status!)" selected>
                              {{ order.status }}
                            </mat-chip>
                          </p>
                        </div>
                        
                        <div class="order-items-section">
                          <h4>Order Items</h4>
                          <div class="order-items">
                            <div *ngFor="let item of order.items" class="order-item">
                              <div class="item-info">
                                <div class="item-details">
                                  <span class="item-name">Product #{{ item.productId }}</span>
                                  <span class="item-category">Product ID: {{ item.productId }}</span>
                                </div>
                                <div class="item-pricing">
                                  <span class="item-quantity">Qty: {{ item.quantity }}</span>
                                  <span class="item-price">{{ item.price | currency }}</span>
                                  <span class="item-subtotal">{{ (item.price * item.quantity) | currency }}</span>
                                </div>
                              </div>
                            </div>
                          </div>
                          
                          <div class="order-summary">
                            <div class="summary-row">
                              <span>Subtotal:</span>
                              <span>{{ getSubtotal(order) | currency }}</span>
                            </div>
                            <div class="summary-row total">
                              <span><strong>Total:</strong></span>
                              <span><strong>{{ order.totalAmount | currency }}</strong></span>
                            </div>
                          </div>
                        </div>
                        
                        <div class="order-actions">
                          <button mat-raised-button color="primary" (click)="updateOrderStatus(order.id!, 'Processing')" 
                                  *ngIf="order.status === 'Pending'">
                            <mat-icon>play_arrow</mat-icon>
                            Start Processing
                          </button>
                          <button mat-raised-button color="accent" (click)="updateOrderStatus(order.id!, 'Shipped')" 
                                  *ngIf="order.status === 'Processing'">
                            <mat-icon>local_shipping</mat-icon>
                            Mark as Shipped
                          </button>
                          <button mat-raised-button color="warn" (click)="updateOrderStatus(order.id!, 'Delivered')" 
                                  *ngIf="order.status === 'Shipped'">
                            <mat-icon>check_circle</mat-icon>
                            Mark as Delivered
                          </button>
                        </div>
                      </div>
                    </mat-expansion-panel>
                  </mat-accordion>
                </div>
              </mat-card-content>
            </mat-card>
          </div>
        </mat-sidenav-content>
      </mat-sidenav-container>
    </div>
  `,
  styles: [`
    .orders-container {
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
    
    .orders-content {
      max-width: 1200px;
      margin: 0 auto;
    }
    
    .orders-content h1 {
      margin-bottom: 20px;
      color: #333;
      font-size: 2rem;
    }
    
    .orders-card {
      margin-bottom: 20px;
    }
    
    .no-orders {
      text-align: center;
      padding: 40px 20px;
    }
    
    .no-orders-icon {
      font-size: 64px;
      width: 64px;
      height: 64px;
      color: #ccc;
      margin-bottom: 16px;
    }
    
    .no-orders h3 {
      margin-bottom: 8px;
      color: #666;
    }
    
    .no-orders p {
      margin-bottom: 20px;
      color: #999;
    }
    
    .order-panel {
      margin-bottom: 16px;
    }
    
    .order-total {
      margin-left: 16px;
      font-weight: 500;
      color: #1976d2;
    }
    
    .order-details {
      padding: 16px 0;
    }
    
    .customer-info, .order-items-section {
      margin-bottom: 24px;
    }
    
    .customer-info h4, .order-items-section h4 {
      margin-bottom: 16px;
      color: #333;
      border-bottom: 1px solid #eee;
      padding-bottom: 8px;
    }
    
    .customer-info p {
      margin-bottom: 8px;
      color: #666;
    }
    
    .order-items {
      margin-bottom: 16px;
    }
    
    .order-item {
      padding: 16px;
      border: 1px solid #eee;
      border-radius: 8px;
      margin-bottom: 12px;
      background-color: #fafafa;
    }
    
    .item-info {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    
    .item-details {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    
    .item-name {
      font-weight: 500;
      color: #333;
      font-size: 1.1rem;
    }
    
    .item-category {
      color: #666;
      font-size: 0.9rem;
    }
    
    .item-pricing {
      display: flex;
      align-items: center;
      gap: 16px;
    }
    
    .item-quantity {
      color: #666;
    }
    
    .item-price {
      color: #1976d2;
      font-weight: 500;
    }
    
    .item-subtotal {
      font-weight: 600;
      color: #333;
    }
    
    .order-summary {
      background-color: #f8f9fa;
      padding: 16px;
      border-radius: 8px;
      border: 1px solid #e9ecef;
    }
    
    .summary-row {
      display: flex;
      justify-content: space-between;
      margin-bottom: 8px;
    }
    
    .summary-row.total {
      border-top: 1px solid #dee2e6;
      padding-top: 8px;
      margin-top: 8px;
      font-size: 1.1rem;
    }
    
    .order-actions {
      margin-top: 20px;
      display: flex;
      gap: 12px;
      flex-wrap: wrap;
    }
    
    .order-actions button {
      min-width: 160px;
    }
    
    .active-link {
      background-color: rgba(25, 118, 210, 0.1);
      color: #1976d2;
    }
    
    @media (max-width: 768px) {
      .sidenav {
        width: 200px;
      }
      
      .item-info {
        flex-direction: column;
        align-items: flex-start;
        gap: 12px;
      }
      
      .item-pricing {
        width: 100%;
        justify-content: space-between;
      }
      
      .order-actions {
        flex-direction: column;
      }
      
      .order-actions button {
        min-width: auto;
      }
    }
  `]
})
export class SellerOrdersComponent implements OnInit {
  orders: Order[] = [];

  ngOnInit(): void {
    this.loadOrders();
  }

  loadOrders(): void {
    // This would call the order service to load seller orders
    // For now, using mock data
    this.orders = [
      {
        id: 1,
        customerId: 1,
        orderDate: new Date().toISOString(),
        status: 'Pending',
        totalAmount: 299.99,
        shippingAddress: '123 Main St, City, State 12345',
        items: [
          {
            id: 1,
            productId: 1,
            quantity: 1,
            price: 299.99
          }
        ]
      },
      {
        id: 2,
        customerId: 2,
        orderDate: new Date(Date.now() - 86400000).toISOString(), // Yesterday
        status: 'Processing',
        totalAmount: 149.98,
        shippingAddress: '456 Oak Ave, City, State 12345',
        items: [
          {
            id: 2,
            productId: 2,
            quantity: 2,
            price: 74.99
          }
        ]
      }
    ];
  }

  getStatusColor(status: string): string {
    switch (status.toLowerCase()) {
      case 'pending':
        return 'warn';
      case 'processing':
        return 'accent';
      case 'shipped':
        return 'primary';
      case 'delivered':
        return 'primary';
      default:
        return 'primary';
    }
  }

  getSubtotal(order: Order): number {
    return order.items.reduce((sum: number, item: any) => sum + (item.price * item.quantity), 0);
  }

  updateOrderStatus(orderId: number, newStatus: string): void {
    // This would call the order service to update the order status
    console.log(`Updating order ${orderId} status to ${newStatus}`);
    
    const order = this.orders.find(o => o.id === orderId);
    if (order) {
      order.status = newStatus;
    }
  }
}
