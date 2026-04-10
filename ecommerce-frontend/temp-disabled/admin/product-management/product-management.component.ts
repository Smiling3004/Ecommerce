import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { ApiService } from '../../../services/api.service';
import { Product } from '../../../models/product.model';

@Component({
  selector: 'app-product-management',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatCardModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatSelectModule, MatTableModule, MatIconModule, MatDialogModule],
  template: `
    <div class="product-management">
      <div class="header">
        <h1>Product Management</h1>
        <button mat-raised-button color="primary" (click)="openAddDialog()">
          <mat-icon>add</mat-icon>
          Add Product
        </button>
      </div>

      <mat-card class="products-table">
        <mat-card-content>
          <table mat-table [dataSource]="products" class="mat-elevation-z8">
            <ng-container matColumnDef="id">
              <th mat-header-cell *matHeaderCellDef>ID</th>
              <td mat-cell *matCellDef="let product">{{ product.id }}</td>
            </ng-container>

            <ng-container matColumnDef="name">
              <th mat-header-cell *matHeaderCellDef>Name</th>
              <td mat-cell *matCellDef="let product">{{ product.name }}</td>
            </ng-container>

            <ng-container matColumnDef="category">
              <th mat-header-cell *matHeaderCellDef>Category</th>
              <td mat-cell *matCellDef="let product">{{ product.category }}</td>
            </ng-container>

            <ng-container matColumnDef="price">
              <th mat-header-cell *matHeaderCellDef>Price</th>
              <td mat-cell *matCellDef="let product">${{ product.price }}</td>
            </ng-container>

            <ng-container matColumnDef="stock">
              <th mat-header-cell *matHeaderCellDef>Stock</th>
              <td mat-cell *matCellDef="let product">{{ product.stockQuantity }}</td>
            </ng-container>

            <ng-container matColumnDef="status">
              <th mat-header-cell *matHeaderCellDef>Status</th>
              <td mat-cell *matCellDef="let product">
                <span [class]="'status-' + product.status?.toLowerCase()">
                  {{ product.status }}
                </span>
              </td>
            </ng-container>

            <ng-container matColumnDef="actions">
              <th mat-header-cell *matHeaderCellDef>Actions</th>
              <td mat-cell *matCellDef="let product">
                <button mat-icon-button color="primary" (click)="editProduct(product)">
                  <mat-icon>edit</mat-icon>
                </button>
                <button mat-icon-button color="warn" (click)="deleteProduct(product.id)">
                  <mat-icon>delete</mat-icon>
                </button>
              </td>
            </ng-container>

            <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
            <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
          </table>
        </mat-card-content>
      </mat-card>

      <!-- Add/Edit Product Dialog -->
      <ng-template #productDialog>
        <div class="dialog-content">
          <h2 mat-dialog-title>{{ isEditing ? 'Edit Product' : 'Add Product' }}</h2>
          <form [formGroup]="productForm" (ngSubmit)="onSubmit()">
            <mat-dialog-content>
              <mat-form-field appearance="outline" class="full-width">
                <mat-label>Product Name</mat-label>
                <input matInput formControlName="name" placeholder="Enter product name">
                <mat-error *ngIf="productForm.get('name')?.hasError('required')">
                  Product name is required
                </mat-error>
              </mat-form-field>

            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Description</mat-label>
              <textarea matInput formControlName="description" rows="3" placeholder="Enter product description"></textarea>
              <mat-error *ngIf="productForm.get('description')?.hasError('required')">
                Description is required
              </mat-error>
            </mat-form-field>

            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Price</mat-label>
              <input matInput type="number" formControlName="price" placeholder="Enter price">
              <mat-error *ngIf="productForm.get('price')?.hasError('required')">
                Price is required
              </mat-error>
              <mat-error *ngIf="productForm.get('price')?.hasError('min')">
                Price must be greater than 0
              </mat-error>
            </mat-form-field>

            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Original Price</mat-label>
              <input matInput type="number" formControlName="originalPrice" placeholder="Enter original price">
            </mat-form-field>

            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Stock Quantity</mat-label>
              <input matInput type="number" formControlName="stockQuantity" placeholder="Enter stock quantity">
              <mat-error *ngIf="productForm.get('stockQuantity')?.hasError('required')">
                Stock quantity is required
              </mat-error>
              <mat-error *ngIf="productForm.get('stockQuantity')?.hasError('min')">
                Stock quantity must be 0 or greater
              </mat-error>
            </mat-form-field>

            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Category</mat-label>
              <mat-select formControlName="category">
                <mat-option value="Electronics">Electronics</mat-option>
                <mat-option value="Clothing">Clothing</mat-option>
                <mat-option value="Books">Books</mat-option>
                <mat-option value="Home">Home</mat-option>
                <mat-option value="Sports">Sports</mat-option>
              </mat-select>
              <mat-error *ngIf="productForm.get('category')?.hasError('required')">
                Category is required
              </mat-error>
            </mat-form-field>

            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Brand</mat-label>
              <input matInput formControlName="brand" placeholder="Enter brand">
            </mat-form-field>

            <mat-form-field appearance="outline" class="full-width">
              <mat-label>SKU</mat-label>
              <input matInput formControlName="sku" placeholder="Enter SKU">
            </mat-form-field>

            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Image URL</mat-label>
              <input matInput formControlName="imageUrl" placeholder="Enter image URL">
            </mat-form-field>

            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Rating</mat-label>
              <input matInput type="number" formControlName="rating" min="0" max="5" step="0.1" placeholder="Enter rating">
            </mat-form-field>

            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Review Count</mat-label>
              <input matInput type="number" formControlName="reviewCount" min="0" placeholder="Enter review count">
            </mat-form-field>

            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Status</mat-label>
              <mat-select formControlName="status">
                <mat-option value="ACTIVE">Active</mat-option>
                <mat-option value="INACTIVE">Inactive</mat-option>
                <mat-option value="OUT_OF_STOCK">Out of Stock</mat-option>
              </mat-select>
              <mat-error *ngIf="productForm.get('status')?.hasError('required')">
                Status is required
              </mat-error>
            </mat-form-field>
          </mat-dialog-content>

          <mat-dialog-actions align="end">
            <button mat-button mat-dialog-close>Cancel</button>
            <button mat-raised-button color="primary" type="submit" [disabled]="productForm.invalid || isLoading">
              {{ isLoading ? (isEditing ? 'Updating...' : 'Creating...') : (isEditing ? 'Update' : 'Create') }}
            </button>
          </mat-dialog-actions>
        </form>
      </ng-template>
    </div>
  `,
  styles: [`
    .product-management {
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
    .products-table {
      margin-bottom: 20px;
    }
    .full-width {
      width: 100%;
      margin-bottom: 16px;
    }
    .status-active {
      color: #4caf50;
      font-weight: bold;
    }
    .status-inactive {
      color: #f44336;
      font-weight: bold;
    }
    .status-out_of_stock {
      color: #ff9800;
      font-weight: bold;
    }
    .dialog-content {
      padding: 20px;
      min-width: 500px;
    }
    table {
      width: 100%;
    }
    .mat-column-actions {
      width: 120px;
    }
  `]
})
export class ProductManagementComponent implements OnInit {
  private fb = inject(FormBuilder);
  private apiService = inject(ApiService);
  private snackBar = inject(MatSnackBar);
  private dialog = inject(MatDialog);

  products: Product[] = [];
  displayedColumns: string[] = ['id', 'name', 'category', 'price', 'stock', 'status', 'actions'];
  productForm: FormGroup;
  isEditing = false;
  editingProductId: number | null = null;
  isLoading = false;

  constructor() {
    this.productForm = this.fb.group({
      name: ['', Validators.required],
      description: ['', Validators.required],
      price: [0, [Validators.required, Validators.min(0)]],
      originalPrice: [0],
      stockQuantity: [0, [Validators.required, Validators.min(0)]],
      category: ['', Validators.required],
      brand: [''],
      sku: [''],
      imageUrl: [''],
      rating: [0],
      reviewCount: [0],
      status: ['ACTIVE', Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.apiService.getAllProducts().subscribe({
      next: (products) => {
        this.products = products;
      },
      error: (error) => {
        this.snackBar.open('Failed to load products', 'Close', { duration: 3000 });
      }
    });
  }

  openAddDialog(): void {
    this.isEditing = false;
    this.editingProductId = null;
    this.productForm.reset({
      price: 0,
      originalPrice: 0,
      stockQuantity: 0,
      status: 'ACTIVE',
      rating: 0,
      reviewCount: 0
    });
    
    this.dialog.open(this.productDialog, {
      width: '600px'
    });
  }

  editProduct(product: Product): void {
    this.isEditing = true;
    this.editingProductId = product.id;
    this.productForm.patchValue(product);
    
    this.dialog.open(this.productDialog, {
      width: '600px'
    });
  }

  onSubmit(): void {
    if (this.productForm.valid) {
      this.isLoading = true;
      const productData = this.productForm.value;

      if (this.isEditing && this.editingProductId) {
        this.apiService.updateProduct(this.editingProductId, productData).subscribe({
          next: (product) => {
            this.snackBar.open('Product updated successfully!', 'Close', { duration: 3000 });
            this.loadProducts();
            this.dialog.closeAll();
            this.isLoading = false;
          },
          error: (error) => {
            this.snackBar.open('Failed to update product', 'Close', { duration: 3000 });
            this.isLoading = false;
          }
        });
      } else {
        this.apiService.addProduct(productData).subscribe({
          next: (product) => {
            this.snackBar.open('Product created successfully!', 'Close', { duration: 3000 });
            this.loadProducts();
            this.dialog.closeAll();
            this.isLoading = false;
          },
          error: (error) => {
            this.snackBar.open('Failed to create product', 'Close', { duration: 3000 });
            this.isLoading = false;
          }
        });
      }
    }
  }

  deleteProduct(productId: number): void {
    if (confirm('Are you sure you want to delete this product?')) {
      this.apiService.deleteProduct(productId).subscribe({
        next: () => {
          this.snackBar.open('Product deleted successfully!', 'Close', { duration: 3000 });
          this.loadProducts();
        },
        error: (error) => {
          this.snackBar.open('Failed to delete product', 'Close', { duration: 3000 });
        }
      });
    }
  }
}
