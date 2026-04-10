import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="container">
      <h2>Shopping Cart</h2>
      <div *ngIf="cartItems.length === 0; else cartContent" class="empty">
        <p>Your cart is empty.</p>
        <a routerLink="/products" class="btn">Continue Shopping</a>
      </div>
      
      <ng-template #cartContent>
        <div class="list">
          <div class="row" *ngFor="let item of cartItems">
            <div class="thumb" *ngIf="item.product?.imageUrl" [style.backgroundImage]="'url(' + item.product?.imageUrl + ')'"></div>
            <div class="info">
              <div class="name">{{ item.product?.name || 'Product' }}</div>
              <div class="meta">
                <span>Price: {{ item.unitPrice | currency }}</span>
                <span class="qty">
                  Qty:
                  <button class="chip" (click)="changeQty(item.id, item.quantity - 1)" [disabled]="item.quantity <= 1">-</button>
                  <span class="qv">{{ item.quantity }}</span>
                  <button class="chip" (click)="changeQty(item.id, item.quantity + 1)">+</button>
                </span>
                <span>Total: {{ item.totalPrice | currency }}</span>
              </div>
            </div>
            <div class="actions">
              <button class="btn danger" (click)="removeFromCart(item.product?.id)">Remove</button>
            </div>
          </div>
        </div>
        
        <div class="summary">
          <div class="total">Total: {{ getTotalPrice() | currency }}</div>
          <button class="btn" (click)="orderNow()">Order Now</button>
        </div>
      </ng-template>
    </div>
  `
})
export class CartComponent implements OnInit {
  private api = inject(ApiService);
  private auth = inject(AuthService);
  cartItems: any[] = [];

  ngOnInit(): void {
    this.loadCart();
  }

  loadCart(): void {
    const userId = Number(localStorage.getItem('user_id')) || 1;
    this.api.getCart(userId).subscribe(items => {
      this.cartItems = items;
    });
  }

  removeFromCart(productId?: number): void {
    if (!productId) return;
    const userId = Number(localStorage.getItem('user_id')) || 1;
    this.api.removeFromCart(userId, productId).subscribe(() => {
      this.loadCart();
    });
  }

  getTotalPrice(): number {
    return this.cartItems.reduce((total, item) => total + (item.totalPrice || 0), 0);
  }

  orderNow(): void {
    const userId = Number(localStorage.getItem('user_id')) || 1;
    // Minimal required fields; adapt as needed
    this.api.createOrder(userId, 'Shipping Address', 'Billing Address', '0000000000', 'customer@example.com').subscribe(() => {
      window.location.href = '/orders';
    });
  }

  changeQty(cartItemId?: number, newQty?: number): void {
    if (!cartItemId || !newQty || newQty < 1) return;
    this.api.updateCartItemQuantity(cartItemId, newQty).subscribe(() => this.loadCart());
  }
}

// component styles
export const styles = [`
  .container { padding: 20px; margin-top: 64px; }
  h2 { margin-bottom: 16px; }
  .empty { text-align: center; padding: 40px 0; }
  .btn { display: inline-block; padding: 8px 14px; border-radius: 6px; background: #2563eb; color: #fff; text-decoration: none; border: none; cursor: pointer; }
  .btn.danger { background: #e11d48; }
  .list { display: flex; flex-direction: column; gap: 12px; }
  .row { display: grid; grid-template-columns: 96px 1fr auto; gap: 12px; align-items: center; border: 1px solid #e5e7eb; border-radius: 10px; padding: 12px; background: #fff; }
  .thumb { width: 96px; height: 72px; background-size: cover; background-position: center; border-radius: 8px; }
  .info { display: flex; flex-direction: column; gap: 6px; }
  .name { font-weight: 600; color: #111827; }
  .meta { display: flex; gap: 16px; color: #6b7280; }
  .summary { margin-top: 16px; display: flex; justify-content: space-between; align-items: center; }
  .total { font-weight: 700; color: #111827; }
`];

