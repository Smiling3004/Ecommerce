import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatGridListModule } from '@angular/material/grid-list';
import { NavigationComponent } from '../navigation/navigation.component';
import { ApiService } from '../../services/api.service';
import { AuthService } from '../../services/auth.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, MatCardModule, MatButtonModule, MatIconModule, MatGridListModule, NavigationComponent],
  template: `
    <app-navigation></app-navigation>
    
    <div class="home-container">
      <!-- Hero Section -->
      <div class="hero-section">
        <div class="hero-content">
          <h1>Welcome to Our E-Commerce Store</h1>
          <p>Discover amazing products at great prices</p>
          <!-- Only show Shop Now for customers or non-authenticated users -->
          <button 
            *ngIf="!isSeller()" 
            mat-raised-button 
            color="primary" 
            routerLink="/products" 
            class="cta-button">
            Shop Now
          </button>
          <!-- Show different CTA for sellers -->
          <button 
            *ngIf="isSeller()" 
            mat-raised-button 
            color="accent" 
            routerLink="/seller" 
            class="cta-button">
            Go to Dashboard
          </button>
        </div>
      </div>

      <!-- Featured Categories -->
      <div class="section">
        <h2>Shop by Category</h2>
        <div class="categories-grid">
          <mat-card class="category-card" [routerLink]="['/products']" [queryParams]="{ category: 'Electronics' }">
            <mat-card-content>
              <mat-icon class="category-icon">phone_android</mat-icon>
              <h3>Electronics</h3>
              <p>Latest gadgets and devices</p>
            </mat-card-content>
          </mat-card>

          <mat-card class="category-card" [routerLink]="['/products']" [queryParams]="{ category: 'Clothing' }">
            <mat-card-content>
              <mat-icon class="category-icon">checkroom</mat-icon>
              <h3>Clothing</h3>
              <p>Fashion for everyone</p>
            </mat-card-content>
          </mat-card>

          <mat-card class="category-card" [routerLink]="['/products']" [queryParams]="{ category: 'Books' }">
            <mat-card-content>
              <mat-icon class="category-icon">book</mat-icon>
              <h3>Books</h3>
              <p>Knowledge and entertainment</p>
            </mat-card-content>
          </mat-card>

          <mat-card class="category-card" [routerLink]="['/products']" [queryParams]="{ category: 'Home & Garden' }">
            <mat-card-content>
              <mat-icon class="category-icon">home</mat-icon>
              <h3>Home & Garden</h3>
              <p>Make your home beautiful</p>
            </mat-card-content>
          </mat-card>
        </div>
      </div>

      <!-- Featured Products -->
      <div class="section">
        <h2>Featured Products</h2>
        <div class="products-grid">
          <mat-card *ngFor="let product of featuredProducts" class="product-card" [routerLink]="['/products', product.id]">
            <img mat-card-image [src]="product.imageUrl || 'assets/placeholder.jpg'" [alt]="product.name" class="product-image">
            <mat-card-content>
              <h3>{{ product.name }}</h3>
              <p class="product-description">{{ product.description }}</p>
              <div class="product-price">
                <span class="current-price">{{ product.price | currency }}</span>
              </div>
            </mat-card-content>
            <mat-card-actions>
              <!-- Only show Add to Cart for customers -->
              <button 
                *ngIf="!isSeller()" 
                mat-raised-button 
                color="primary" 
                (click)="addToCart(product.id || 0)">
                Add to Cart
              </button>
              <!-- Show Edit button for sellers -->
              <button 
                *ngIf="isSeller()" 
                mat-raised-button 
                color="accent" 
                [routerLink]="['/seller/products', product.id, 'edit']">
                Edit Product
              </button>
              <button mat-icon-button color="warn" (click)="addToWishlist(product.id || 0)">
                <mat-icon>favorite_border</mat-icon>
              </button>
            </mat-card-actions>
          </mat-card>
        </div>
      </div>

      <!-- Special Offers -->
      <div class="section">
        <h2>Special Offers</h2>
        <div class="offers-grid">
          <mat-card class="offer-card">
            <mat-card-content>
              <h3>Free Shipping</h3>
              <p>On orders over $50</p>
            </mat-card-content>
          </mat-card>

          <mat-card class="offer-card">
            <mat-card-content>
              <h3>20% Off</h3>
              <p>New customer discount</p>
            </mat-card-content>
          </mat-card>

          <mat-card class="offer-card">
            <mat-card-content>
              <h3>Easy Returns</h3>
              <p>30-day return policy</p>
            </mat-card-content>
          </mat-card>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .home-container {
      padding-top: 64px; /* Account for fixed toolbar */
    }
    .hero-section {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      text-align: center;
      padding: 80px 20px;
      margin-bottom: 40px;
    }
    .hero-content h1 {
      font-size: 3rem;
      margin-bottom: 20px;
      font-weight: 300;
    }
    .hero-content p {
      font-size: 1.2rem;
      margin-bottom: 30px;
      opacity: 0.9;
    }
    .cta-button {
      font-size: 1.1rem;
      padding: 12px 30px;
    }
    .section {
      padding: 40px 20px;
      max-width: 1200px;
      margin: 0 auto;
    }
    .section h2 {
      text-align: center;
      margin-bottom: 30px;
      color: #333;
      font-size: 2rem;
    }
    .categories-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 20px;
      margin-bottom: 40px;
    }
    .category-card {
      text-align: center;
      cursor: pointer;
      transition: transform 0.2s;
    }
    .category-card:hover {
      transform: translateY(-5px);
    }
    .category-icon {
      font-size: 48px;
      width: 48px;
      height: 48px;
      color: #1976d2;
      margin-bottom: 16px;
    }
    .category-card h3 {
      margin: 16px 0 8px 0;
      color: #333;
    }
    .category-card p {
      color: #666;
      margin: 0;
    }
    .products-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 20px;
      margin-bottom: 40px;
    }
    .product-card {
      cursor: pointer;
      transition: transform 0.2s;
    }
    .product-card:hover {
      transform: translateY(-5px);
    }
    .product-image {
      height: 200px;
      object-fit: cover;
    }
    .product-card h3 {
      margin: 16px 0 8px 0;
      color: #333;
    }
    .product-description {
      color: #666;
      margin-bottom: 16px;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
    .product-price {
      margin-bottom: 12px;
    }
    .current-price {
      font-size: 1.2rem;
      font-weight: bold;
      color: #1976d2;
      margin-right: 8px;
    }
    .offers-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 20px;
    }
    .offer-card {
      text-align: center;
      background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
      color: white;
    }
    .offer-card h3 {
      margin: 16px 0 8px 0;
      font-size: 1.5rem;
    }
    .offer-card p {
      margin: 0;
      opacity: 0.9;
    }
    @media (max-width: 768px) {
      .hero-content h1 {
        font-size: 2rem;
      }
      .categories-grid, .products-grid, .offers-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class HomeComponent implements OnInit {
  private apiService = inject(ApiService);
  private authService = inject(AuthService);

  featuredProducts: Product[] = [];

  ngOnInit(): void {
    // Only load products if we're in a browser environment
    if (typeof window !== 'undefined') {
      this.loadFeaturedProducts();
    }
  }

  loadFeaturedProducts(): void {
    this.apiService.getFeaturedPublicProducts().subscribe({
      next: (products) => {
        this.featuredProducts = products.slice(0, 6);
      },
      error: (error) => {
        console.error('Failed to load featured products:', error);
      }
    });
  }

  isSeller(): boolean {
    return this.authService.isSeller();
  }

  addToCart(productId: number): void {
    const userId = Number(localStorage.getItem('user_id')) || 1;
    this.apiService.addToCart(userId, productId, 1).subscribe(() => {
      window.location.href = '/cart';
    });
  }

  addToWishlist(productId: number): void {
    const userId = Number(localStorage.getItem('user_id')) || 1;
    this.apiService.addToWishlist(userId, productId).subscribe(() => {
      window.location.href = '/wishlist';
    });
  }
}


