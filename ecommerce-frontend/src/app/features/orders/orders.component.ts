import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatExpansionModule } from '@angular/material/expansion';
import { NavigationComponent } from '../navigation/navigation.component';
import { Order } from '../../models/order.model';
import { ApiService } from '../../services/api.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule, MatTableModule, MatExpansionModule, NavigationComponent],
  template: `
    <app-navigation></app-navigation>
    
    <div class="orders-container">
      <div class="orders-content">
        <h1>My Orders</h1>
        
        <mat-card class="orders-card">
          <mat-card-content>
            <div *ngIf="orders.length === 0" class="no-orders">
              <mat-icon class="no-orders-icon">shopping_bag</mat-icon>
              <h3>No orders yet</h3>
              <p>Start shopping to see your order history here.</p>
              <button mat-raised-button color="primary" routerLink="/products">
                Browse Products
              </button>
            </div>
            
            <div *ngIf="orders.length > 0">
              <mat-accordion>
                <mat-expansion-panel *ngFor="let order of orders" class="order-panel">
                  <mat-expansion-panel-header>
                    <mat-panel-title>
                      Order #{{ order.id }} - {{ order.orderDate | date:'medium' }}
                    </mat-panel-title>
                    <mat-panel-description>
                      Status: {{ order.status }}
                    </mat-panel-description>
                  </mat-expansion-panel-header>
                  
                  <div class="order-details">
                    <h4>Order Items:</h4>
                    <div class="order-items">
                                             <div *ngFor="let item of order.items" class="order-item">
                                                 <div class="item-info">
                           <span class="item-name">Product #{{ item.productId }}</span>
                           <span class="item-quantity">Qty: {{ item.quantity }}</span>
                           <span class="item-price">{{ item.price | currency }}</span>
                         </div>
                      </div>
                    </div>
                    <div class="order-total">
                      <strong>Total: {{ order.totalAmount | currency }}</strong>
                    </div>
                  </div>
                </mat-expansion-panel>
              </mat-accordion>
            </div>
          </mat-card-content>
        </mat-card>
      </div>
    </div>
  `,
  styles: [`
    .orders-container {
      padding-top: 64px;
      min-height: 100vh;
      background-color: #f5f5f5;
    }
    
    .orders-content {
      max-width: 800px;
      margin: 0 auto;
      padding: 40px 20px;
    }
    
    .orders-content h1 {
      text-align: center;
      margin-bottom: 30px;
      color: #333;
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
    
    .order-details {
      padding: 16px 0;
    }
    
    .order-details h4 {
      margin-bottom: 16px;
      color: #333;
    }
    
    .order-items {
      margin-bottom: 16px;
    }
    
    .order-item {
      padding: 12px;
      border: 1px solid #eee;
      border-radius: 4px;
      margin-bottom: 8px;
      background-color: #fafafa;
    }
    
    .item-info {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    
    .item-name {
      font-weight: 500;
      color: #333;
    }
    
    .item-quantity {
      color: #666;
    }
    
    .item-price {
      font-weight: 500;
      color: #1976d2;
    }
    
    .order-total {
      text-align: right;
      padding-top: 16px;
      border-top: 1px solid #eee;
      color: #333;
    }
  `]
})
export class OrdersComponent implements OnInit {
  orders: Order[] = [];
  private api = inject(ApiService);
  private auth = inject(AuthService);

  ngOnInit(): void {
    // Load customer orders
    this.loadOrders();
  }

  loadOrders(): void {
    const userId = Number(localStorage.getItem('user_id')) || 1;
    this.api.getOrdersByUser(userId).subscribe((orders) => {
      // map backend shape to frontend model if needed
      this.orders = (orders as any[]).map((o: any) => ({
        id: o.id,
        customerId: userId,
        orderDate: o.orderDate,
        status: o.status,
        totalAmount: o.totalAmount,
        shippingAddress: o.shippingAddress,
        items: (o.orderItems || []).map((it: any) => ({
          id: it.id,
          productId: it.product?.id || it.productId,
          quantity: it.quantity,
          price: it.price
        }))
      }));
    });
  }
}
