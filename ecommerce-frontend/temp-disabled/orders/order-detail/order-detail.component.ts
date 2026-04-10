import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatChipsModule } from '@angular/material/chips';
import { ApiService } from '../../../services/api.service';
import { Order } from '../../../models/order.model';

@Component({
  selector: 'app-order-detail',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule, MatDividerModule, MatChipsModule],
  template: `
    <div class="order-detail-container">
      <div class="header">
        <button mat-button routerLink="/orders">
          <mat-icon>arrow_back</mat-icon>
          Back to Orders
        </button>
        <h1>Order Details</h1>
      </div>

      <div *ngIf="order" class="order-content">
        <mat-card class="order-info">
          <mat-card-header>
            <mat-card-title>Order #{{ order.orderNumber }}</mat-card-title>
            <mat-card-subtitle>
              <mat-chip [color]="getStatusColor(order.status)" selected>
                {{ order.status }}
              </mat-chip>
            </mat-card-subtitle>
          </mat-card-header>
          <mat-card-content>
            <div class="order-meta">
              <p><strong>Order Date:</strong> {{ order.orderDate | date }}</p>
              <p><strong>Total Amount:</strong> ${{ order.totalAmount }}</p>
              <p><strong>Payment Status:</strong> {{ order.paymentStatus }}</p>
            </div>
          </mat-card-content>
        </mat-card>

        <mat-card class="order-items">
          <mat-card-header>
            <mat-card-title>Order Items</mat-card-title>
          </mat-card-header>
          <mat-card-content>
            <div *ngFor="let item of order.orderItems" class="order-item">
              <div class="item-info">
                <h4>{{ item.product?.name }}</h4>
                <p>Quantity: {{ item.quantity }}</p>
                <p>Price: ${{ item.unitPrice }}</p>
              </div>
              <div class="item-total">
                ${{ item.totalPrice }}
              </div>
            </div>
            <mat-divider></mat-divider>
            <div class="order-total">
              <h3>Total: ${{ order.totalAmount }}</h3>
            </div>
          </mat-card-content>
        </mat-card>

        <mat-card class="shipping-info">
          <mat-card-header>
            <mat-card-title>Shipping Information</mat-card-title>
          </mat-card-header>
          <mat-card-content>
            <p><strong>Shipping Address:</strong></p>
            <p>{{ order.shippingAddress }}</p>
            <p><strong>Billing Address:</strong></p>
            <p>{{ order.billingAddress }}</p>
            <p><strong>Phone:</strong> {{ order.phone }}</p>
            <p><strong>Email:</strong> {{ order.email }}</p>
            <p *ngIf="order.notes"><strong>Notes:</strong> {{ order.notes }}</p>
          </mat-card-content>
        </mat-card>
      </div>

      <div *ngIf="!order && !isLoading" class="no-order">
        <p>Order not found</p>
      </div>
    </div>
  `,
  styles: [`
    .order-detail-container {
      padding: 20px;
      background-color: #f5f5f5;
      min-height: 100vh;
    }
    .header {
      display: flex;
      align-items: center;
      margin-bottom: 20px;
    }
    .header h1 {
      margin: 0 0 0 16px;
      color: #333;
    }
    .order-content {
      max-width: 800px;
      margin: 0 auto;
    }
    .order-info, .order-items, .shipping-info {
      margin-bottom: 20px;
    }
    .order-meta p {
      margin: 8px 0;
    }
    .order-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 15px 0;
      border-bottom: 1px solid #eee;
    }
    .order-item:last-child {
      border-bottom: none;
    }
    .item-info h4 {
      margin: 0 0 5px 0;
      color: #333;
    }
    .item-info p {
      margin: 2px 0;
      color: #666;
    }
    .item-total {
      font-weight: bold;
      font-size: 1.1em;
    }
    .order-total {
      text-align: right;
      margin-top: 20px;
    }
    .order-total h3 {
      margin: 0;
      color: #333;
    }
    .shipping-info p {
      margin: 8px 0;
    }
    .no-order {
      text-align: center;
      padding: 40px;
      color: #666;
    }
  `]
})
export class OrderDetailComponent implements OnInit {
  private apiService = inject(ApiService);
  private route = inject(ActivatedRoute);

  order: Order | null = null;
  isLoading = false;

  ngOnInit(): void {
    const orderId = this.route.snapshot.params['id'];
    if (orderId) {
      this.loadOrder(orderId);
    }
  }

  loadOrder(orderId: number): void {
    this.isLoading = true;
    this.apiService.getOrderById(orderId).subscribe({
      next: (order) => {
        this.order = order;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Failed to load order:', error);
        this.isLoading = false;
      }
    });
  }

  getStatusColor(status: string): string {
    switch (status?.toUpperCase()) {
      case 'PENDING':
        return 'warn';
      case 'CONFIRMED':
        return 'accent';
      case 'SHIPPED':
        return 'primary';
      case 'DELIVERED':
        return 'primary';
      case 'CANCELLED':
        return 'warn';
      default:
        return 'primary';
    }
  }
}
