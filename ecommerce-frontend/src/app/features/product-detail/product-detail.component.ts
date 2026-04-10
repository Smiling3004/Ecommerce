import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { NavigationComponent } from '../navigation/navigation.component';
import { ApiService } from '../../services/api.service';
import { Product } from '../../models/product.model'

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, MatCardModule, MatButtonModule, MatIconModule, MatChipsModule, NavigationComponent],
  template: `
    <app-navigation></app-navigation>
    
    <div class="product-detail-container">
      <div class="product-detail-content">
        <div *ngIf="isLoading" class="loading">
          <mat-icon class="loading-icon">hourglass_empty</mat-icon>
          <p>Loading product...</p>
        </div>
        
        <div *ngIf="!isLoading && product" class="product-detail">
          <div class="product-header">
            <button mat-button (click)="goBack()" class="back-button">
              <mat-icon>arrow_back</mat-icon>
              Back to Products
            </button>
          </div>
          
          <div class="product-content">
            <div class="product-image-section">
              <img [src]="product.imageUrl || 'assets/placeholder.jpg'" [alt]="product.name" class="product-image">
            </div>
            
            <div class="product-info-section">
              <h1 class="product-title">{{ product.name }}</h1>
              
              <div class="product-category">
                <mat-chip color="primary" selected>{{ product.category }}</mat-chip>
              </div>
              
              <div class="product-price">
                <span class="current-price">{{ product.price | currency }}</span>
              </div>
              
              <div class="product-stock">
                <span class="stock-label">Stock:</span>
                        <span [class]="product.quantity > 0 ? 'in-stock' : 'out-of-stock'">
          {{ product.quantity > 0 ? product.quantity + ' available' : 'Out of stock' }}
        </span>
              </div>
              
              <div class="product-description">
                <h3>Description</h3>
                <p>{{ product.description }}</p>
              </div>
              
              <div class="product-actions">
                <button mat-raised-button color="primary" class="add-to-cart-btn" 
                        (click)="addToCart(product.id!)" 
                        [disabled]="product.quantity === 0">
                  <mat-icon>shopping_cart</mat-icon>
                  {{ product.quantity > 0 ? 'Add to Cart' : 'Out of Stock' }}
                </button>
                
                                  <button mat-icon-button color="warn" class="wishlist-btn" (click)="addToWishlist(product.id!)">
                  <mat-icon>favorite_border</mat-icon>
                </button>
              </div>
            </div>
          </div>
        </div>
        
        <div *ngIf="!isLoading && !product" class="not-found">
          <mat-icon class="not-found-icon">error</mat-icon>
          <h3>Product Not Found</h3>
          <p>The product you're looking for doesn't exist or has been removed.</p>
          <button mat-raised-button color="primary" routerLink="/products">
            Browse Products
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .product-detail-container {
      padding-top: 64px;
      min-height: 100vh;
      background-color: #f5f5f5;
    }
    
    .product-detail-content {
      max-width: 1200px;
      margin: 0 auto;
      padding: 40px 20px;
    }
    
    .loading, .not-found {
      text-align: center;
      padding: 40px 20px;
    }
    
    .loading-icon, .not-found-icon {
      font-size: 64px;
      width: 64px;
      height: 64px;
      color: #ccc;
      margin-bottom: 16px;
    }
    
    .loading p, .not-found h3, .not-found p {
      margin-bottom: 16px;
      color: #666;
    }
    
    .product-header {
      margin-bottom: 20px;
    }
    
    .back-button {
      color: #666;
    }
    
    .product-content {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 40px;
      align-items: start;
    }
    
    .product-image-section {
      text-align: center;
    }
    
    .product-image {
      max-width: 100%;
      max-height: 500px;
      border-radius: 12px;
      box-shadow: 0 4px 20px rgba(0,0,0,0.1);
    }
    
    .product-info-section {
      padding: 20px;
      background: white;
      border-radius: 12px;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    }
    
    .product-title {
      font-size: 2.5rem;
      margin-bottom: 16px;
      color: #333;
      font-weight: 300;
    }
    
    .product-category {
      margin-bottom: 20px;
    }
    
    .product-price {
      margin-bottom: 20px;
    }
    
    .current-price {
      font-size: 2rem;
      font-weight: bold;
      color: #1976d2;
    }
    
    .product-stock {
      margin-bottom: 24px;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    
    .stock-label {
      font-weight: 500;
      color: #666;
    }
    
    .in-stock {
      color: #4caf50;
      font-weight: 500;
    }
    
    .out-of-stock {
      color: #f44336;
      font-weight: 500;
    }
    
    .product-description {
      margin-bottom: 32px;
    }
    
    .product-description h3 {
      margin-bottom: 12px;
      color: #333;
      font-size: 1.2rem;
    }
    
    .product-description p {
      color: #666;
      line-height: 1.6;
      font-size: 1rem;
    }
    
    .product-actions {
      display: flex;
      gap: 16px;
      align-items: center;
    }
    
    .add-to-cart-btn {
      flex: 1;
      padding: 12px 24px;
      font-size: 1.1rem;
    }
    
    .wishlist-btn {
      padding: 12px;
    }
    
    @media (max-width: 768px) {
      .product-content {
        grid-template-columns: 1fr;
        gap: 20px;
      }
      
      .product-title {
        font-size: 2rem;
      }
      
      .current-price {
        font-size: 1.5rem;
      }
      
      .product-actions {
        flex-direction: column;
      }
      
      .add-to-cart-btn {
        width: 100%;
      }
    }
  `]
})
export class ProductDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private apiService = inject(ApiService);
  
  product: Product | null = null;
  isLoading = true;

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const productId = +params['id'];
      this.loadProduct(productId);
    });
  }

  loadProduct(productId: number): void {
    this.isLoading = true;
    this.apiService.getProductById(productId).subscribe({
      next: (product) => {
        this.product = product;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Failed to load product:', error);
        this.product = null;
        this.isLoading = false;
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/products']);
  }

  addToCart(productId: number): void {
    // This would call the cart service
    console.log('Adding to cart:', productId);
  }

  addToWishlist(productId: number): void {
    // This would call the wishlist service
    console.log('Adding to wishlist:', productId);
  }
}
