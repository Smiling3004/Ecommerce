import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { Product } from '../../models/product.model';
import { RouterLink } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Subscription } from 'rxjs';
import { AuthService } from '../../services/auth.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, RouterLink, ReactiveFormsModule],
  template: `
    <h2>Products</h2>

    <div class="filters" *ngIf="!canManageProducts()">
      <label>
        Category:
        <select (change)="onCategoryChange($event)">
          <option value="">All</option>
          <option *ngFor="let c of categories" [value]="c" [selected]="c === currentCategory">
            {{ c }}
          </option>
        </select>
      </label>
      <button class="btn" (click)="clearCategory()" *ngIf="currentCategory">Clear</button>
    </div>

    <!-- Seller/Admin-only form -->
    <form
      *ngIf="canManageProducts()"
      [formGroup]="form"
      (ngSubmit)="save()"
      style="display:grid; gap:.5rem; max-width:420px; margin-bottom:1rem;"
    >
      <h3>{{ editingId ? 'Update Product' : 'Add Product' }}</h3>
      <input placeholder="Name" formControlName="name" required />
      <input placeholder="Description" formControlName="description" />
      <input placeholder="Category" formControlName="category" />
      <input type="number" placeholder="Price" formControlName="price" required />
      <input type="number" placeholder="Quantity" formControlName="quantity" required />
      <input placeholder="Image URL" formControlName="imageUrl" />
      <div>
        <button type="submit" [disabled]="form.invalid">
          {{ editingId ? 'Update' : 'Create' }}
        </button>
        <button type="button" (click)="resetForm()" *ngIf="editingId">Cancel</button>
      </div>
    </form>

    <div>
      <button (click)="reload()">Reload</button>
    </div>

    <div class="grid">
      <div class="card" *ngFor="let p of products">
        <div
          class="thumb"
          *ngIf="p.imageUrl"
          [style.backgroundImage]="'url(' + p.imageUrl + ')'"
        ></div>
        <div class="content">
          <a [routerLink]="['/products', p.id]" class="title">{{ p.name }}</a>
          <div class="meta">
            <span class="price">{{ p.price | currency }}</span>
            <span class="category">{{ p.category }}</span>
          </div>
        </div>
        <div class="actions">
          <ng-container *ngIf="canManageProducts(); else customerActions">
            <button class="btn" (click)="edit(p)">Edit</button>
            <button class="btn danger" (click)="remove(p)">Delete</button>
          </ng-container>
          <ng-template #customerActions>
            <button class="btn" (click)="addToCart(p)">Add to Cart</button>
            <button class="btn alt" (click)="addToWishlist(p)">Add to Wishlist</button>
          </ng-template>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
        gap: 16px;
      }
      .card {
        border: 1px solid #e5e7eb;
        border-radius: 10px;
        overflow: hidden;
        background: #fff;
        display: flex;
        flex-direction: column;
      }
      .thumb {
        width: 100%;
        padding-top: 56%;
        background-size: cover;
        background-position: center;
      }
      .content {
        padding: 12px;
        flex: 1;
      }
      .title {
        font-weight: 600;
        text-decoration: none;
        color: #111827;
      }
      .meta {
        display: flex;
        justify-content: space-between;
        margin-top: 6px;
        color: #6b7280;
      }
      .price {
        color: #2563eb;
        font-weight: 700;
      }
      .actions {
        padding: 12px;
        display: flex;
        gap: 8px;
      }
      .btn {
        padding: 8px 12px;
        border: none;
        border-radius: 6px;
        background: #2563eb;
        color: #fff;
        cursor: pointer;
      }
      .btn.alt {
        background: #059669;
      }
      .btn.danger {
        background: #e11d48;
      }
    `,
  ],
})
export class ProductsComponent implements OnInit, OnDestroy {
  private api = inject(ApiService);
  private auth = inject(AuthService);
  private route = inject(ActivatedRoute);
  private fb = inject(FormBuilder);
  private subscription = new Subscription();

  products: Product[] = [];
  categories: string[] = [];
  currentCategory: string = '';
  form: FormGroup = this.fb.group({
    name: ['', Validators.required],
    description: [''],
    price: [0, Validators.required],
    quantity: [0, Validators.required],
    category: [''],
    imageUrl: [''],
  });
  editingId: number | null = null;

  ngOnInit(): void {
    // Only load products if we're in a browser environment
    if (typeof window !== 'undefined') {
      this.route.queryParamMap.subscribe((params) => {
        const category = params.get('category');
        this.currentCategory = category || '';
        if (this.currentCategory) {
          this.api
            .getProductsByCategory(this.currentCategory)
            .subscribe((ps) => (this.products = ps));
        } else {
          this.reload();
        }
      });

      if (!this.canManageProducts()) {
        this.api.getPublicCategories().subscribe((cats) => (this.categories = cats));
      }

      // Subscribe to product changes
      this.subscription.add(
        this.api.products$.subscribe((products) => {
          this.products = products;
        })
      );
    }
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  reload(): void {
    if (this.canManageProducts()) {
      this.api.getAllProducts().subscribe();
    } else {
      this.api.getPublicProducts().subscribe();
    }
  }

  edit(p: Product): void {
    this.editingId = p.id ?? null;
    this.form.patchValue(p);
  }

  resetForm(): void {
    this.editingId = null;
    this.form.reset({
      name: '',
      description: '',
      price: 0,
      quantity: 0,
      category: '',
      imageUrl: '',
    });
  }

  save(): void {
    const value = this.form.value as Product;
    if (this.editingId) {
      this.api.updateProduct(this.editingId, value).subscribe(() => {
        this.resetForm();
        // No need to call reload() as the BehaviorSubject will automatically update
      });
    } else {
      this.api.createProduct(value).subscribe(() => {
        this.resetForm();
        // No need to call reload() as the BehaviorSubject will automatically update
      });
    }
  }

  remove(p: Product): void {
    if (!p.id) return;
    this.api.deleteProduct(p.id).subscribe();
    // No need to call reload() as the BehaviorSubject will automatically update
  }

  canManageProducts(): boolean {
    return this.auth.isSeller() || this.auth.isAdmin();
  }

  addToCart(p: Product): void {
    const user = this.auth.getCurrentUser();
    if (!user) return;
    const userId = Number(localStorage.getItem('user_id')) || 1; // fallback demo id
    this.api.addToCart(userId, p.id!, 1).subscribe(() => {
      window.location.href = '/cart';
    });
  }

  addToWishlist(p: Product): void {
    const user = this.auth.getCurrentUser();
    if (!user) return;
    const userId = Number(localStorage.getItem('user_id')) || 1; // fallback demo id
    this.api.addToWishlist(userId, p.id!).subscribe(() => {
      window.location.href = '/wishlist';
    });
  }

  onCategoryChange(event: Event): void {
    const target = event.target as HTMLSelectElement;
    const category = target.value;
    this.setCategory(category);
  }

  setCategory(category: string): void {
    this.currentCategory = category;
    if (category) {
      this.api.getProductsByCategory(category).subscribe((ps) => (this.products = ps));
    } else {
      this.reload();
    }
  }

  clearCategory(): void {
    this.setCategory('');
  }
}
