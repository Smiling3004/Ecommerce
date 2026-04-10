import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatStepperModule } from '@angular/material/stepper';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { ApiService } from '../../services/api.service';
import { CartItem } from '../../models/cart-item.model';
import { Order } from '../../models/order.model';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatCardModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatStepperModule, MatDividerModule, MatIconModule],
  template: `
    <div class="checkout-container">
      <mat-card class="checkout-card">
        <mat-card-header>
          <mat-card-title>Checkout</mat-card-title>
        </mat-card-header>
        <mat-card-content>
          <mat-stepper #stepper>
            <!-- Step 1: Order Review -->
            <mat-step label="Order Review">
              <div class="step-content">
                <h3>Order Summary</h3>
                <div class="cart-items">
                  <div *ngFor="let item of cartItems" class="cart-item">
                    <div class="item-details">
                      <h4>{{ item.product?.name }}</h4>
                      <p>Quantity: {{ item.quantity }}</p>
                      <p>Price: ${{ item.unitPrice }}</p>
                    </div>
                    <div class="item-total">
                      ${{ item.totalPrice }}
                    </div>
                  </div>
                </div>
                <mat-divider></mat-divider>
                <div class="order-total">
                  <h3>Total: ${{ getTotalAmount() }}</h3>
                </div>
                <button mat-raised-button color="primary" (click)="stepper.next()">
                  Continue to Shipping
                </button>
              </div>
            </mat-step>

            <!-- Step 2: Shipping Information -->
            <mat-step label="Shipping Information">
              <div class="step-content">
                <form [formGroup]="shippingForm">
                  <mat-form-field appearance="outline" class="full-width">
                    <mat-label>Shipping Address</mat-label>
                    <textarea matInput formControlName="shippingAddress" rows="3" placeholder="Enter shipping address"></textarea>
                    <mat-error *ngIf="shippingForm.get('shippingAddress')?.hasError('required')">
                      Shipping address is required
                    </mat-error>
                  </mat-form-field>

                  <mat-form-field appearance="outline" class="full-width">
                    <mat-label>Billing Address</mat-label>
                    <textarea matInput formControlName="billingAddress" rows="3" placeholder="Enter billing address"></textarea>
                    <mat-error *ngIf="shippingForm.get('billingAddress')?.hasError('required')">
                      Billing address is required
                    </mat-error>
                  </mat-form-field>

                  <mat-form-field appearance="outline" class="full-width">
                    <mat-label>Phone</mat-label>
                    <input matInput formControlName="phone" placeholder="Enter phone number">
                    <mat-error *ngIf="shippingForm.get('phone')?.hasError('required')">
                      Phone number is required
                    </mat-error>
                  </mat-form-field>

                  <mat-form-field appearance="outline" class="full-width">
                    <mat-label>Email</mat-label>
                    <input matInput type="email" formControlName="email" placeholder="Enter email">
                    <mat-error *ngIf="shippingForm.get('email')?.hasError('required')">
                      Email is required
                    </mat-error>
                    <mat-error *ngIf="shippingForm.get('email')?.hasError('email')">
                      Please enter a valid email
                    </mat-error>
                  </mat-form-field>

                  <mat-form-field appearance="outline" class="full-width">
                    <mat-label>Notes (Optional)</mat-label>
                    <textarea matInput formControlName="notes" rows="2" placeholder="Any special instructions?"></textarea>
                  </mat-form-field>
                </form>

                <div class="step-actions">
                  <button mat-button (click)="stepper.previous()">Back</button>
                  <button mat-raised-button color="primary" (click)="stepper.next()" [disabled]="shippingForm.invalid">
                    Continue to Payment
                  </button>
                </div>
              </div>
            </mat-step>

            <!-- Step 3: Payment -->
            <mat-step label="Payment">
              <div class="step-content">
                <h3>Payment Method</h3>
                <p>For demo purposes, orders will be created without actual payment processing.</p>
                
                <div class="payment-summary">
                  <h4>Final Order Summary</h4>
                  <p><strong>Items:</strong> {{ getTotalItems() }}</p>
                  <p><strong>Total Amount:</strong> ${{ getTotalAmount() }}</p>
                  <p><strong>Shipping Address:</strong> {{ shippingForm.get('shippingAddress')?.value }}</p>
                </div>

                <div class="step-actions">
                  <button mat-button (click)="stepper.previous()">Back</button>
                  <button mat-raised-button color="primary" (click)="placeOrder()" [disabled]="isLoading">
                    {{ isLoading ? 'Placing Order...' : 'Place Order' }}
                  </button>
                </div>
              </div>
            </mat-step>
          </mat-stepper>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .checkout-container {
      display: flex;
      justify-content: center;
      padding: 20px;
      background-color: #f5f5f5;
      min-height: 100vh;
    }
    .checkout-card {
      max-width: 800px;
      width: 100%;
    }
    .step-content {
      padding: 20px 0;
    }
    .full-width {
      width: 100%;
      margin-bottom: 16px;
    }
    .cart-items {
      margin: 20px 0;
    }
    .cart-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 10px 0;
      border-bottom: 1px solid #eee;
    }
    .item-details h4 {
      margin: 0 0 5px 0;
    }
    .item-details p {
      margin: 2px 0;
      color: #666;
    }
    .item-total {
      font-weight: bold;
      font-size: 1.1em;
    }
    .order-total {
      text-align: right;
      margin: 20px 0;
    }
    .step-actions {
      display: flex;
      justify-content: space-between;
      margin-top: 20px;
    }
    .payment-summary {
      background-color: #f9f9f9;
      padding: 20px;
      border-radius: 8px;
      margin: 20px 0;
    }
    .payment-summary h4 {
      margin-top: 0;
    }
  `]
})
export class CheckoutComponent implements OnInit {
  private fb = inject(FormBuilder);
  private apiService = inject(ApiService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private snackBar = inject(MatSnackBar);

  shippingForm: FormGroup;
  cartItems: CartItem[] = [];
  isLoading = false;

  constructor() {
    this.shippingForm = this.fb.group({
      shippingAddress: ['', Validators.required],
      billingAddress: ['', Validators.required],
      phone: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      notes: ['']
    });
  }

  ngOnInit(): void {
    const userId = this.route.snapshot.params['userId'] || 1;
    this.loadCart(userId);
  }

  loadCart(userId: number): void {
    this.apiService.getCart(userId).subscribe({
      next: (items) => {
        this.cartItems = items;
      },
      error: (error) => {
        this.snackBar.open('Failed to load cart', 'Close', { duration: 3000 });
      }
    });
  }

  getTotalAmount(): number {
    return this.cartItems.reduce((total, item) => total + Number(item.totalPrice), 0);
  }

  getTotalItems(): number {
    return this.cartItems.reduce((total, item) => total + item.quantity, 0);
  }

  placeOrder(): void {
    if (this.shippingForm.valid && this.cartItems.length > 0) {
      this.isLoading = true;
      const userId = this.route.snapshot.params['userId'] || 1;
      const formValue = this.shippingForm.value;

      this.apiService.createOrder(
        userId,
        formValue.shippingAddress,
        formValue.billingAddress,
        formValue.phone,
        formValue.email,
        formValue.notes
      ).subscribe({
        next: (order) => {
          this.snackBar.open('Order placed successfully!', 'Close', { duration: 3000 });
          this.router.navigate(['/orders']);
        },
        error: (error) => {
          this.snackBar.open('Failed to place order', 'Close', { duration: 3000 });
          this.isLoading = false;
        }
      });
    }
  }
}
