import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatChipsModule } from '@angular/material/chips';
import { ApiService } from '../../../services/api.service';
import { Order } from '../../../models/order.model';

@Component({
  selector: 'app-order-management',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule, MatTableModule, MatSelectModule, MatChipsModule],
  template: `
    <div class="order-management">
      <div class="header">
        <h1>Order Management</h1>
        <button mat-raised-button color="primary" routerLink="/admin">
          <mat-icon>arrow_back</mat-icon>
          Back to Dashboard
        </button>
      </div>

      <mat-card class="orders-table">
        <mat-card-content>
          <table mat-table [dataSource]="orders" class="mat-elevation-z8">
            <ng-container matColumnDef="orderNumber">
              <th mat-header-cell *matHeaderCellDef>Order #</th>
              <td mat-cell *matCellDef="let order">{{ order.orderNumber }}</td>
            </ng-container>

            <ng-container matColumnDef="customer">
              <th mat-header-cell *matHeaderCellDef>Customer</th>
              <td mat-cell *matCellDef="let order">{{ order.user?.username || 'N/A' }}</td>
            </ng-container>

            <ng-container matColumnDef="orderDate">
              <th mat-header-cell *matHeaderCellDef>Order Date</th>
              <td mat-cell *matCellDef="let order">{{ order.orderDate | date }}</td>
            </ng-container>

            <ng-container matColumnDef="totalAmount">
              <th mat-header-cell *matHeaderCellDef>Total</th>
              <td mat-cell *matCellDef="let order">${{ order.totalAmount }}</td>
            </ng-container>

            <ng-container matColumnDef="status">
              <th mat-header-cell *matHeaderCellDef>Status</th>
              <td mat-cell *matCellDef="let order">
                <mat-chip [color]="getStatusColor(order.status)" selected>
                  {{ order.status }}
                </mat-chip>
              </td>
            </ng-container>

            <ng-container matColumnDef="paymentStatus">
              <th mat-header-cell *matHeaderCellDef>Payment</th>
              <td mat-cell *matCellDef="let order">
                <mat-chip [color]="getPaymentStatusColor(order.paymentStatus)" selected>
                  {{ order.paymentStatus }}
                </mat-chip>
              </td>
            </ng-container>

            <ng-container matColumnDef="actions">
              <th mat-header-cell *matHeaderCellDef>Actions</th>
              <td mat-cell *matCellDef="let order">
                <button mat-icon-button color="primary" (click)="viewOrder(order.id)">
                  <mat-icon>visibility</mat-icon>
                </button>
                <mat-select 
                  [value]="order.status" 
                  (selectionChange)="updateOrderStatus(order.id, $event.value)"
                  placeholder="Update Status">
                  <mat-option value="PENDING">Pending</mat-option>
                  <mat-option value="CONFIRMED">Confirmed</mat-option>
                  <mat-option value="SHIPPED">Shipped</mat-option>
                  <mat-option value="DELIVERED">Delivered</mat-option>
                  <mat-option value="CANCELLED">Cancelled</mat-option>
                </mat-select>
              </td>
            </ng-container>

            <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
            <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
          </table>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .order-management {
      padding: 20px;
      background-color: #f5f5f5;
      min-height: 100vh;
    }
    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20px;
    }
    .header h1 {
      margin: 0;
      color: #333;
    }
    .orders-table {
      margin-bottom: 20px;
    }
    table {
      width: 100%;
    }
    .mat-column-actions {
      width: 200px;
    }
    mat-select {
      min-width: 120px;
      margin-left: 8px;
    }
  `]
})
export class OrderManagementComponent implements OnInit {
  private apiService = inject(ApiService);
  private router = inject(Router);
  private snackBar = inject(MatSnackBar);

  orders: Order[] = [];
  displayedColumns: string[] = ['orderNumber', 'customer', 'orderDate', 'totalAmount', 'status', 'paymentStatus', 'actions'];

  ngOnInit(): void {
    this.loadOrders();
  }

  loadOrders(): void {
    // For demo purposes, using mock data since getAllOrders is not implemented
    this.orders = [
      {
        id: 1,
        orderNumber: 'ORD-001',
        status: 'PENDING',
        paymentStatus: 'PENDING',
        totalAmount: 299.99,
        orderDate: new Date(),
        user: { id: 1, username: 'john_doe' } as any,
        orderItems: [],
        createdAt: new Date(),
        updatedAt: new Date()
      } as Order
    ];
  }

  viewOrder(orderId: number): void {
    this.router.navigate(['/orders', orderId]);
  }

  updateOrderStatus(orderId: number, newStatus: string): void {
    this.apiService.updateOrderStatus(orderId, newStatus).subscribe({
      next: (order) => {
        this.snackBar.open('Order status updated successfully!', 'Close', { duration: 3000 });
        this.loadOrders();
      },
      error: (error) => {
        this.snackBar.open('Failed to update order status', 'Close', { duration: 3000 });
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

  getPaymentStatusColor(paymentStatus: string): string {
    switch (paymentStatus?.toUpperCase()) {
      case 'PENDING':
        return 'warn';
      case 'PAID':
        return 'primary';
      case 'FAILED':
        return 'warn';
      default:
        return 'primary';
    }
  }
}
