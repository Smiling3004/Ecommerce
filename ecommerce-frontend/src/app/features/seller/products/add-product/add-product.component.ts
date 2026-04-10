import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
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
import { ApiService } from '../../../../services/api.service';

@Component({
  selector: 'app-add-product',
  standalone: true,
  imports: [
    CommonModule, RouterLink, MatCardModule, MatButtonModule, MatIconModule,
    MatSidenavModule, MatListModule, MatToolbarModule, MatStepperModule,
    MatFormFieldModule, MatInputModule, ReactiveFormsModule, NavigationComponent
  ],
  template: `
    <app-navigation></app-navigation>
    <div class="add-product-container">
      <mat-sidenav-container class="sidenav-container">
        <mat-sidenav #drawer class="sidenav" fixedInViewport [attr.role]="'navigation'" [mode]="'side'" [opened]="true">
          <mat-toolbar class="sidenav-toolbar"><span>Seller Menu</span></mat-toolbar>
          <mat-nav-list>
            <a mat-list-item routerLink="/seller" routerLinkActive="active-link"><mat-icon>dashboard</mat-icon><span>Dashboard</span></a>
            <a mat-list-item routerLink="/seller/catalog" routerLinkActive="active-link"><mat-icon>category</mat-icon><span>Catalog</span></a>
            <a mat-list-item routerLink="/seller/orders" routerLinkActive="active-link"><mat-icon>receipt</mat-icon><span>Orders</span></a>
          </mat-nav-list>
        </mat-sidenav>

        <mat-sidenav-content class="sidenav-content">
          <div class="add-product-content">
            <h1>Add New Product - {{ categoryName }}</h1>

            <mat-card class="form-card">
              <mat-card-content>
                <mat-stepper #stepper [linear]="true">
                  <mat-step [stepControl]="basicInfoForm" label="Basic Information">
                    <form [formGroup]="basicInfoForm">
                      <div class="step-content">
                        <h3>Product Details</h3>
                        <mat-form-field class="full-width">
                          <mat-label>Product Title</mat-label>
                          <input matInput formControlName="name" placeholder="Enter product title" />
                          <mat-error *ngIf="basicInfoForm.get('name')?.hasError('required')">Product title is required</mat-error>
                        </mat-form-field>

                        <mat-form-field class="full-width">
                          <mat-label>Short Description</mat-label>
                          <input matInput formControlName="shortDescription" placeholder="Brief product description" />
                          <mat-error *ngIf="basicInfoForm.get('shortDescription')?.hasError('required')">Short description is required</mat-error>
                        </mat-form-field>

                        <mat-form-field class="full-width">
                          <mat-label>Full Description</mat-label>
                          <textarea matInput formControlName="description" rows="4" placeholder="Detailed product description"></textarea>
                          <mat-error *ngIf="basicInfoForm.get('description')?.hasError('required')">Full description is required</mat-error>
                        </mat-form-field>
                      </div>

                      <div class="step-actions">
                        <button mat-button matStepperNext [disabled]="basicInfoForm.invalid">Next <mat-icon>arrow_forward</mat-icon></button>
                      </div>
                    </form>
                  </mat-step>

                  <mat-step [stepControl]="pricingForm" label="Pricing & Stock">
                    <form [formGroup]="pricingForm">
                      <div class="step-content">
                        <h3>Pricing & Inventory</h3>
                        <mat-form-field class="full-width">
                          <mat-label>Price</mat-label>
                          <input matInput type="number" formControlName="price" placeholder="0.00" min="0" step="0.01" />
                          <span matPrefix>$&nbsp;</span>
                          <mat-error *ngIf="pricingForm.get('price')?.hasError('required')">Price is required</mat-error>
                        </mat-form-field>

                        <mat-form-field class="full-width">
                          <mat-label>Discount (Optional)</mat-label>
                          <input matInput type="number" formControlName="discount" placeholder="0" min="0" max="100" step="1" />
                          <span matSuffix>%</span>
                        </mat-form-field>

                        <mat-form-field class="full-width">
                          <mat-label>Stock Quantity</mat-label>
                          <input matInput type="number" formControlName="stock" placeholder="0" min="0" step="1" />
                          <mat-error *ngIf="pricingForm.get('stock')?.hasError('required')">Stock quantity is required</mat-error>
                        </mat-form-field>
                      </div>

                      <div class="step-actions">
                        <button mat-button matStepperPrevious><mat-icon>arrow_back</mat-icon>Back</button>
                        <button mat-button matStepperNext [disabled]="pricingForm.invalid">Next <mat-icon>arrow_forward</mat-icon></button>
                      </div>
                    </form>
                  </mat-step>

                  <mat-step [stepControl]="mediaForm" label="Media">
                    <form [formGroup]="mediaForm">
                      <div class="step-content">
                        <h3>Product Images</h3>
                        <mat-form-field class="full-width">
                          <mat-label>Image URL</mat-label>
                          <input matInput formControlName="imageUrl" placeholder="https://picsum.photos/800/600" />
                          <mat-error *ngIf="mediaForm.get('imageUrl')?.hasError('required')">Image URL is required</mat-error>
                          <mat-error *ngIf="mediaForm.get('imageUrl')?.hasError('pattern')">Please enter a valid URL</mat-error>
                        </mat-form-field>

                        <div class="image-preview" *ngIf="mediaForm.get('imageUrl')?.value">
                          <img [src]="mediaForm.get('imageUrl')?.value" alt="Product preview" class="preview-image" />
                        </div>

                        <div class="upload-placeholder" *ngIf="!mediaForm.get('imageUrl')?.value">
                          <mat-icon class="upload-icon">image</mat-icon>
                          <p>Image preview will appear here</p>
                        </div>
                      </div>

                      <div class="step-actions">
                        <button mat-button matStepperPrevious><mat-icon>arrow_back</mat-icon>Back</button>
                        <button mat-raised-button color="primary" (click)="submitProduct()" [disabled]="isSubmitting">
                          <mat-icon *ngIf="!isSubmitting">check</mat-icon>
                          <span *ngIf="isSubmitting">Creating...</span>
                          <span *ngIf="!isSubmitting">Create Product</span>
                        </button>
                      </div>
                    </form>
                  </mat-step>
                </mat-stepper>
              </mat-card-content>
            </mat-card>
          </div>
        </mat-sidenav-content>
      </mat-sidenav-container>
    </div>
  `,
  styles: [ /* keep your styles (unchanged) */ `
    .add-product-container { padding-top: 64px; height: calc(100vh - 64px); }
    .sidenav-container { height: 100%; }
    .sidenav { width: 250px; background-color: #fafafa; }
    .sidenav-toolbar { background-color: #1976d2; color: white; font-weight: 500; }
    .sidenav-content { background-color: #f5f5f5; padding: 20px; }
    .add-product-content { max-width: 800px; margin: 0 auto; }
    .full-width { width: 100%; margin-bottom: 16px; }
    .step-actions { display:flex; justify-content:space-between; margin-top:20px }
    .preview-image { max-width:100%; max-height:200px; border-radius:8px; box-shadow:0 2px 8px rgba(0,0,0,0.1); }
    .upload-placeholder { text-align:center; padding:40px 20px; border:2px dashed #ccc; border-radius:8px; margin-top:20px; }
  `]
})
export class AddProductComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private fb = inject(FormBuilder);
  private snackBar = inject(MatSnackBar);
  private api = inject(ApiService);
  private cdr = inject(ChangeDetectorRef);

  category = '';
  categoryName = '';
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
      this.category = params['category'];
      this.loadCategoryName();
    });
  }

  loadCategoryName(): void {
    const categoryMap: { [key: string]: string } = {
      electronics: 'Electronics',
      clothing: 'Clothing',
      books: 'Books',
      home: 'Home & Garden',
      sports: 'Sports & Outdoors',
      beauty: 'Beauty & Health'
    };
    this.categoryName = categoryMap[this.category] || this.category;
  }

  submitProduct(): void {
    if (!(this.basicInfoForm.valid && this.pricingForm.valid && this.mediaForm.valid)) return;

    this.isSubmitting = true;

    // Build payload using backend expected field names
    const payload: any = {
      name: this.basicInfoForm.get('name')?.value,
      description: this.basicInfoForm.get('description')?.value,
      price: this.pricingForm.get('price')?.value,
      originalPrice: this.pricingForm.get('price')?.value, // optional
      stockQuantity: this.pricingForm.get('stock')?.value, // backend expects this
      category: this.category,
      brand: 'Unknown',
      imageUrl: this.mediaForm.get('imageUrl')?.value
    };

    console.log('Creating product payload:', payload);

    this.api.createProduct(payload).subscribe({
      next: (created) => {
        // Defer UI updates to next tick
        setTimeout(() => {
          this.isSubmitting = false;
          this.snackBar.open('Product created successfully!', 'Close', { duration: 3000 });
          // navigate back to seller catalog
          this.router.navigate(['/seller/catalog', this.category]);
          this.cdr.detectChanges();
        }, 0);
      },
      error: (err) => {
        setTimeout(() => {
          this.isSubmitting = false;
          this.snackBar.open(err?.error?.message || 'Failed to create product', 'Close', { duration: 4000 });
          this.cdr.detectChanges();
        }, 0);
        console.error('Create product error', err);
      }
    });
  }
}
