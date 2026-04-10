import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { WishlistItem } from '../../models/wishlist-item.model';

@Component({
  selector: 'app-wishlist',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container">
      <h2>My Wishlist</h2>

      <div *ngIf="items.length === 0; else listTpl" class="empty">
        <p>Your wishlist is empty.</p>
        <a href="/products" class="btn">Browse Products</a>
      </div>

      <ng-template #listTpl>
        <div class="grid">
          <div class="card" *ngFor="let i of items">
            <div class="thumb" *ngIf="i.product?.imageUrl" [style.backgroundImage]="'url(' + i.product?.imageUrl + ')'"></div>
            <div class="content">
              <h3>{{ i.product?.name || ('Product #' + i.productId) }}</h3>
              <p class="price" *ngIf="i.product?.price != null">{{ i.product?.price | currency }}</p>
            </div>
            <div class="actions">
              <button class="btn" (click)="moveToCart(i.productId)">Move to Cart</button>
              <button class="btn secondary" (click)="remove(i.productId)">Remove</button>
            </div>
          </div>
        </div>
      </ng-template>
    </div>
  `,
  styles: [`
    .container { padding: 20px; margin-top: 64px; }
    h2 { margin-bottom: 16px; }
    .empty { text-align: center; padding: 40px 0; }
    .btn { display: inline-block; padding: 8px 14px; border-radius: 6px; background: #1976d2; color: #fff; text-decoration: none; border: none; cursor: pointer; }
    .btn.secondary { background: #e53935; }
    .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 16px; }
    .card { border: 1px solid #e5e7eb; border-radius: 10px; overflow: hidden; background: #fff; display: flex; flex-direction: column; }
    .thumb { width: 100%; padding-top: 56%; background-size: cover; background-position: center; }
    .content { padding: 12px; flex: 1; }
    .content h3 { margin: 0 0 8px; font-size: 16px; }
    .price { color: #2563eb; font-weight: 600; }
    .actions { padding: 12px; display: flex; gap: 8px; }
  `]
})
export class WishlistComponent implements OnInit {
  private api = inject(ApiService);
  items: Array<WishlistItem & { product?: { id: number; name?: string; price?: number; imageUrl?: string } }> = [];

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    const userId = Number(localStorage.getItem('user_id')) || 1;
    this.api.getWishlist(userId).subscribe(items => {
      this.items = items as any;
    });
  }

  remove(productId: number | undefined): void {
    if (!productId) return;
    const userId = Number(localStorage.getItem('user_id')) || 1;
    this.api.removeFromWishlist(userId, productId).subscribe(() => this.load());
  }

  moveToCart(productId: number | undefined): void {
    if (!productId) return;
    const userId = Number(localStorage.getItem('user_id')) || 1;
    this.api.moveWishlistToCart(userId, productId).subscribe(() => this.load());
  }
}


