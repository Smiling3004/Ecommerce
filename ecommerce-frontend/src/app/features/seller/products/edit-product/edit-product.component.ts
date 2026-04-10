import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatStepperModule } from '@angular/material/stepper';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar } from '@angular/material/snack-bar';
import { NavigationComponent } from '../../../navigation/navigation.component';
import { Product } from '../../../../models/product.model';


@Component({
  selector: 'app-edit-product',
  standalone: true,
  imports: [
    CommonModule, RouterLink, MatCardModule, MatButtonModule, MatIconModule, 
    MatSidenavModule, MatListModule, MatToolbarModule, MatStepperModule,
    MatFormFieldModule, MatInputModule, ReactiveFormsModule, NavigationComponent
  ],
  template: `
    <app-navigation></app-navigation>
    
    <div class="edit-product-container">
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
          <div class="edit-product-content">
            <h1>Edit Product</h1>
            
            <div *ngIf="isLoading" class="loading">
              <mat-icon class="loading-icon">hourglass_empty</mat-icon>
              <p>Loading product...</p>
            </div>
            
            <div *ngIf="!isLoading && product">
              <mat-card class="form-card">
                <mat-card-content>
                  <mat-stepper #stepper [linear]="true">
                    <!-- Step 1: Basic Info -->
                    <mat-step [stepControl]="basicInfoForm" label="Basic Information">
                      <form [formGroup]="basicInfoForm">
                        <div class="step-content">
                          <h3>Product Details</h3>
                          <p>Update the basic information about your product.</p>
                          
                          <mat-form-field class="full-width">
                            <mat-label>Product Title</mat-label>
                            <input matInput formControlName="name" placeholder="Enter product title">
                            <mat-error *ngIf="basicInfoForm.get('name')?.hasError('required')">
                              Product title is required
                            </mat-error>
                          </mat-form-field>
                          
                          <mat-form-field class="full-width">
                            <mat-label>Short Description</mat-label>
                            <input matInput formControlName="shortDescription" placeholder="Brief product description">
                            <mat-error *ngIf="basicInfoForm.get('shortDescription')?.hasError('required')">
                              Short description is required
                            </mat-error>
                          </mat-form-field>
                          
                          <mat-form-field class="full-width">
                            <mat-label>Full Description</mat-label>
                            <textarea matInput formControlName="description" rows="4" placeholder="Detailed product description"></textarea>
                            <mat-error *ngIf="basicInfoForm.get('description')?.hasError('required')">
                              Full description is required
                            </mat-error>
                          </mat-form-field>
                        </div>
                        
                        <div class="step-actions">
                          <button mat-button matStepperNext [disabled]="basicInfoForm.invalid">
                            Next
                            <mat-icon>arrow_forward</mat-icon>
                          </button>
                        </div>
                      </form>
                    </mat-step>
                    
                    <!-- Step 2: Pricing & Stock -->
                    <mat-step [stepControl]="pricingForm" label="Pricing & Stock">
                      <form [formGroup]="pricingForm">
                        <div class="step-content">
                          <h3>Pricing & Inventory</h3>
                          <p>Update the price and stock level for your product.</p>
                          
                          <mat-form-field class="full-width">
                            <mat-label>Price</mat-label>
                            <input matInput type="number" formControlName="price" placeholder="0.00" min="0" step="0.01">
                            <span matPrefix>$&nbsp;</span>
                            <mat-error *ngIf="pricingForm.get('price')?.hasError('required')">
                              Price is required
                            </mat-error>
                            <mat-error *ngIf="pricingForm.get('price')?.hasError('min')">
                              Price must be greater than 0
                            </mat-error>
                          </mat-form-field>
                          
                          <mat-form-field class="full-width">
                            <mat-label>Discount (Optional)</mat-label>
                            <input matInput type="number" formControlName="discount" placeholder="0" min="0" max="100" step="1">
                            <span matSuffix>%</span>
                            <mat-error *ngIf="pricingForm.get('discount')?.hasError('min')">
                              Discount cannot be negative
                            </mat-error>
                            <mat-error *ngIf="pricingForm.get('discount')?.hasError('max')">
                              Discount cannot exceed 100%
                            </mat-error>
                          </mat-form-field>
                          
                          <mat-form-field class="full-width">
                            <mat-label>Stock Quantity</mat-label>
                            <input matInput type="number" formControlName="stock" placeholder="0" min="0" step="1">
                            <mat-error *ngIf="pricingForm.get('stock')?.hasError('required')">
                              Stock quantity is required
                            </mat-error>
                            <mat-error *ngIf="pricingForm.get('stock')?.hasError('min')">
                              Stock cannot be negative
                            </mat-error>
                          </mat-form-field>
                        </div>
                        
                        <div class="step-actions">
                          <button mat-button matStepperPrevious>
                            <mat-icon>arrow_back</mat-icon>
                            Back
                          </button>
                          <button mat-button matStepperNext [disabled]="pricingForm.invalid">
                            Next
                            <mat-icon>arrow_forward</mat-icon>
                          </button>
                        </div>
                      </form>
                    </mat-step>
                    
                    <!-- Step 3: Media -->
                    <mat-step [stepControl]="mediaForm" label="Media">
                      <form [formGroup]="mediaForm">
                        <div class="step-content">
                          <h3>Product Images</h3>
                          <p>Update the images for your product.</p>
                          
                          <mat-form-field class="full-width">
                            <mat-label>Image URL</mat-label>
                            <input matInput formControlName="imageUrl" placeholder="https://example.com/image.jpg">
                            <mat-error *ngIf="mediaForm.get('imageUrl')?.hasError('required')">
                              Image URL is required
                            </mat-error>
                            <mat-error *ngIf="mediaForm.get('imageUrl')?.hasError('pattern')">
                              Please enter a valid URL
                            </mat-error>
                          </mat-form-field>
                          
                          <div class="image-preview" *ngIf="mediaForm.get('imageUrl')?.value">
                            <img [src]="mediaForm.get('imageUrl')?.value" alt="Product preview" class="preview-image">
                          </div>
                          
                          <div class="upload-placeholder" *ngIf="!mediaForm.get('imageUrl')?.value">
                            <mat-icon class="upload-icon">image</mat-icon>
                            <p>Image preview will appear here</p>
                          </div>
                        </div>
                        
                        <div class="step-actions">
                          <button mat-button matStepperPrevious>
                            <mat-icon>arrow_back</mat-icon>
                            Back
                          </button>
                          <button mat-raised-button color="primary" (click)="updateProduct()" [disabled]="isSubmitting">
                            <mat-icon *ngIf="!isSubmitting">save</mat-icon>
                            <span *ngIf="isSubmitting">Updating...</span>
                            <span *ngIf="!isSubmitting">Update Product</span>
                          </button>
                        </div>
                      </form>
                    </mat-step>
                  </mat-stepper>
                </mat-card-content>
              </mat-card>
            </div>
            
            <div *ngIf="!isLoading && !product" class="not-found">
              <mat-icon class="not-found-icon">error</mat-icon>
              <h3>Product Not Found</h3>
              <p>The product you're looking for doesn't exist or has been removed.</p>
              <button mat-raised-button color="primary" routerLink="/seller/catalog">
                Back to Catalog
              </button>
            </div>
          </div>
        </mat-sidenav-content>
      </mat-sidenav-container>
    </div>
  `,
  styles: [`
    .edit-product-container {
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
    
    .edit-product-content {
      max-width: 800px;
      margin: 0 auto;
    }
    
    .edit-product-content h1 {
      margin-bottom: 20px;
      color: #333;
      font-size: 2rem;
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
    
    .form-card {
      margin-bottom: 20px;
    }
    
    .step-content {
      padding: 20px 0;
    }
    
    .step-content h3 {
      margin-bottom: 10px;
      color: #333;
    }
    
    .step-content p {
      margin-bottom: 20px;
      color: #666;
    }
    
    .full-width {
      width: 100%;
      margin-bottom: 16px;
    }
    
    .step-actions {
      display: flex;
      justify-content: space-between;
      margin-top: 20px;
    }
    
    .image-preview {
      text-align: center;
      margin-top: 20px;
    }
    
    .preview-image {
      max-width: 100%;
      max-height: 200px;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }
    
    .upload-placeholder {
      text-align: center;
      padding: 40px 20px;
      border: 2px dashed #ccc;
      border-radius: 8px;
      margin-top: 20px;
    }
    
    .upload-icon {
      font-size: 48px;
      width: 48px;
      height: 48px;
      color: #ccc;
      margin-bottom: 16px;
    }
    
    .upload-placeholder p {
      color: #999;
      margin: 0;
    }
    
    .active-link {
      background-color: rgba(25, 118, 210, 0.1);
      color: #1976d2;
    }
    
    @media (max-width: 768px) {
      .sidenav {
        width: 200px;
      }
      
      .step-actions {
        flex-direction: column;
        gap: 16px;
      }
    }
  `]
})
export class EditProductComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private fb = inject(FormBuilder);
  private snackBar = inject(MatSnackBar);
  
  productId: number = 0;
  product: Product | null = null;
  isLoading = true;
  isSubmitting = false;
  
  basicInfoForm: FormGroup;
  pricingForm: FormGroup;
  mediaForm: FormGroup;

  constructor() {
    this.basicInfoForm = this.fb.group({
      name: ['', Validators.required],
      shortDescription: ['', Validators.required],
      description: ['', Validators.required]
    });
    
    this.pricingForm = this.fb.group({
      price: ['', [Validators.required, Validators.min(0.01)]],
      discount: [0, [Validators.min(0), Validators.max(100)]],
      stock: ['', [Validators.required, Validators.min(0)]]
    });
    
    this.mediaForm = this.fb.group({
      imageUrl: ['', [Validators.required, Validators.pattern('https?://.+')]]
    });
  }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.productId = +params['id'];
      this.loadProduct();
    });
  }

  loadProduct(): void {
    // This would call the product service to load the product by ID
    // For now, using mock data
    setTimeout(() => {
      this.product = {
        id: this.productId,
        name: 'Sample Product',
        description: 'This is a sample product description that can be edited.',
        price: 99.99,
        category: 'Electronics',
        quantity: 10,
        imageUrl: 'https://via.placeholder.com/300x200'
      };
      
      this.populateForms();
      this.isLoading = false;
    }, 500);
  }

  populateForms(): void {
    if (this.product) {
      this.basicInfoForm.patchValue({
        name: this.product.name,
        shortDescription: this.product.description.substring(0, 100),
        description: this.product.description
      });
      
      this.pricingForm.patchValue({
        price: this.product.price,
        discount: 0,
        stock: this.product.quantity
      });
      
      this.mediaForm.patchValue({
        imageUrl: this.product.imageUrl
      });
    }
  }

  updateProduct(): void {
    if (this.basicInfoForm.valid && this.pricingForm.valid && this.mediaForm.valid) {
      this.isSubmitting = true;
      
      const updatedProduct: Partial<Product> = {
        id: this.productId,
        name: this.basicInfoForm.get('name')?.value,
        description: this.basicInfoForm.get('description')?.value,
        price: this.pricingForm.get('price')?.value,
        quantity: this.pricingForm.get('stock')?.value,
        imageUrl: this.mediaForm.get('imageUrl')?.value
      };
      
      // This would call the product service to update the product
      console.log('Updating product:', updatedProduct);
      
      // Simulate API call
      setTimeout(() => {
        this.isSubmitting = false;
        this.snackBar.open('Product updated successfully!', 'Close', {
          duration: 3000,
          horizontalPosition: 'center',
          verticalPosition: 'bottom'
        });
        
        // Navigate back to the category products page
        this.router.navigate(['/seller/catalog', this.product?.category]);
      }, 1000);
    }
  }
}
