import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatTableModule } from '@angular/material/table';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NavigationComponent } from '../../../navigation/navigation.component';
import { Product } from '../../../../models/product.model';

@Component({
  selector: 'app-seller-products',
  standalone: true,
  imports: [
    CommonModule, RouterLink, MatCardModule, MatButtonModule, MatIconModule, 
    MatSidenavModule, MatListModule, MatToolbarModule, MatTableModule, 
    MatInputModule, MatFormFieldModule, MatSelectModule, MatPaginatorModule, 
    MatSortModule, FormsModule, ReactiveFormsModule, NavigationComponent
  ],
  template: `
    <app-navigation></app-navigation>
    
    <div class="products-container">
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
          <div class="products-content">
            <div class="header-section">
              <h1>{{ categoryName }} Products</h1>
              <button mat-raised-button color="primary" [routerLink]="['/seller/products/add', category]">
                <mat-icon>add</mat-icon>
                Add New Product
              </button>
            </div>
            
            <mat-card class="filters-card">
              <mat-card-content>
                <div class="filters-row">
                  <mat-form-field class="search-field">
                    <mat-label>Search Products</mat-label>
                    <input matInput [(ngModel)]="searchTerm" placeholder="Search by name or description...">
                    <mat-icon matSuffix>search</mat-icon>
                  </mat-form-field>
                  
                  <mat-form-field class="sort-field">
                    <mat-label>Sort By</mat-label>
                    <mat-select [(ngModel)]="sortBy">
                      <mat-option value="name">Name</mat-option>
                      <mat-option value="price">Price</mat-option>
                      <mat-option value="quantity">Stock</mat-option>
                      <mat-option value="date">Date Added</mat-option>
                    </mat-select>
                  </mat-form-field>
                </div>
              </mat-card-content>
            </mat-card>
            
            <mat-card class="products-table-card">
              <mat-card-content>
                <div *ngIf="filteredProducts.length === 0" class="no-products">
                  <mat-icon class="no-products-icon">inventory</mat-icon>
                  <h3>No products found</h3>
                  <p>Start by adding your first product to this category.</p>
                  <button mat-raised-button color="primary" [routerLink]="['/seller/products/add', category]">
                    <mat-icon>add</mat-icon>
                    Add Product
                  </button>
                </div>
                
                <div *ngIf="filteredProducts.length > 0">
                  <table mat-table [dataSource]="filteredProducts" class="products-table">
                    <ng-container matColumnDef="name">
                      <th mat-header-cell *matHeaderCellDef>Product Name</th>
                      <td mat-cell *matCellDef="let product">{{ product.name }}</td>
                    </ng-container>
                    
                    <ng-container matColumnDef="price">
                      <th mat-header-cell *matHeaderCellDef>Price</th>
                      <td mat-cell *matCellDef="let product">{{ product.price | currency }}</td>
                    </ng-container>
                    
                    <ng-container matColumnDef="quantity">
                      <th mat-header-cell *matHeaderCellDef>Stock</th>
                      <td mat-cell *matCellDef="let product">
                        <span [class]="product.quantity > 0 ? 'in-stock' : 'out-of-stock'">
                          {{ product.quantity }}
                        </span>
                      </td>
                    </ng-container>
                    
                    <ng-container matColumnDef="actions">
                      <th mat-header-cell *matHeaderCellDef>Actions</th>
                      <td mat-cell *matCellDef="let product">
                        <button mat-icon-button color="primary" [routerLink]="['/seller/products', product.id, 'edit']" matTooltip="Edit Product">
                          <mat-icon>edit</mat-icon>
                        </button>
                        <button mat-icon-button color="warn" (click)="deleteProduct(product.id)" matTooltip="Delete Product">
                          <mat-icon>delete</mat-icon>
                        </button>
                      </td>
                    </ng-container>
                    
                    <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
                    <!-- <tr mat-row *matRowDef="let row" class="product-row"></tr> -->
                    <tr mat-row *matRowDef="let row; columns: displayedColumns" class="product-row"></tr>

                  </table>
                </div>
              </mat-card-content>
            </mat-card>
          </div>
        </mat-sidenav-content>
      </mat-sidenav-container>
    </div>
  `,
  styles: [`
    .products-container {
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
    
    .products-content {
      max-width: 1200px;
      margin: 0 auto;
    }
    
    .header-section {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20px;
    }
    
    .header-section h1 {
      margin: 0;
      color: #333;
      font-size: 2rem;
    }
    
    .filters-card {
      margin-bottom: 20px;
    }
    
    .filters-row {
      display: flex;
      gap: 20px;
      align-items: center;
    }
    
    .search-field {
      flex: 1;
      min-width: 300px;
    }
    
    .sort-field {
      min-width: 150px;
    }
    
    .products-table-card {
      margin-bottom: 20px;
    }
    
    .no-products {
      text-align: center;
      padding: 40px 20px;
    }
    
    .no-products-icon {
      font-size: 64px;
      width: 64px;
      height: 64px;
      color: #ccc;
      margin-bottom: 16px;
    }
    
    .no-products h3 {
      margin-bottom: 8px;
      color: #666;
    }
    
    .no-products p {
      margin-bottom: 20px;
      color: #999;
    }
    
    .products-table {
      width: 100%;
    }
    
    .product-row:hover {
      background-color: #f5f5f5;
    }
    
    .in-stock {
      color: #4caf50;
      font-weight: 500;
    }
    
    .out-of-stock {
      color: #f44336;
      font-weight: 500;
    }
    
    .active-link {
      background-color: rgba(25, 118, 210, 0.1);
      color: #1976d2;
    }
    
    @media (max-width: 768px) {
      .sidenav {
        width: 200px;
      }
      
      .header-section {
        flex-direction: column;
        gap: 16px;
        align-items: stretch;
      }
      
      .filters-row {
        flex-direction: column;
        align-items: stretch;
      }
      
      .search-field, .sort-field {
        min-width: auto;
      }
    }
  `]
})
export class SellerProductsComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  
  category: string = '';
  categoryName: string = '';
  products: Product[] = [];
  filteredProducts: Product[] = [];
  searchTerm: string = '';
  sortBy: string = 'name';
  
      displayedColumns: string[] = ['name', 'price', 'quantity', 'actions'];

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.category = params['category'];
      this.loadCategoryName();
      this.loadProducts();
    });
  }

  loadCategoryName(): void {
    const categoryMap: { [key: string]: string } = {
      'electronics': 'Electronics',
      'clothing': 'Clothing',
      'books': 'Books',
      'home': 'Home & Garden',
      'sports': 'Sports & Outdoors',
      'beauty': 'Beauty & Health'
    };
    this.categoryName = categoryMap[this.category] || this.category;
  }

  loadProducts(): void {
    // This would call the product service to load products by category
    // For now, using mock data
    this.products = [
      {
        id: 1,
        name: 'Sample Product 1',
        description: 'Sample description for product 1',
        price: 99.99,
        category: this.category,
        quantity: 10,
        imageUrl: ''
      },
      {
        id: 2,
        name: 'Sample Product 2',
        description: 'Sample description for product 2',
        price: 149.99,
        category: this.category,
        quantity: 5,
        imageUrl: ''
      }
    ];
    this.filterProducts();
  }

  filterProducts(): void {
    this.filteredProducts = this.products.filter(product => {
      const matchesSearch = !this.searchTerm || 
        product.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(this.searchTerm.toLowerCase());
      
      return matchesSearch;
    });
    
    this.sortProducts();
  }

  sortProducts(): void {
    this.filteredProducts.sort((a, b) => {
      switch (this.sortBy) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'price':
          return a.price - b.price;
              case 'quantity':
        return a.quantity - b.quantity;
        case 'date':
          return 0; // Would use actual date field
        default:
          return 0;
      }
    });
  }

  deleteProduct(productId: number): void {
    if (confirm('Are you sure you want to delete this product?')) {
      // This would call the product service to delete the product
      console.log('Deleting product:', productId);
      this.products = this.products.filter(p => p.id !== productId);
      this.filterProducts();
    }
  }
}
