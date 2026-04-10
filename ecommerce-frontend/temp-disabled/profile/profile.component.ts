import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatTabsModule } from '@angular/material/tabs';
import { UserService } from '../../services/user.service';
import { Customer } from '../../models/customer.model';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatCardModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatTabsModule],
  template: `
    <div class="profile-container">
      <mat-card class="profile-card">
        <mat-card-header>
          <mat-card-title>Profile</mat-card-title>
        </mat-card-header>
        <mat-card-content>
          <mat-tab-group>
            <mat-tab label="Personal Info">
              <div class="tab-content">
                <form [formGroup]="profileForm" (ngSubmit)="onSubmit()">
                  <mat-form-field appearance="outline" class="full-width">
                    <mat-label>Full Name</mat-label>
                    <input matInput formControlName="fullName" placeholder="Enter full name">
                    <mat-error *ngIf="profileForm.get('fullName')?.hasError('required')">
                      Full name is required
                    </mat-error>
                  </mat-form-field>

                  <mat-form-field appearance="outline" class="full-width">
                    <mat-label>Email</mat-label>
                    <input matInput type="email" formControlName="email" placeholder="Enter email">
                    <mat-error *ngIf="profileForm.get('email')?.hasError('required')">
                      Email is required
                    </mat-error>
                    <mat-error *ngIf="profileForm.get('email')?.hasError('email')">
                      Please enter a valid email
                    </mat-error>
                  </mat-form-field>

                  <mat-form-field appearance="outline" class="full-width">
                    <mat-label>Phone</mat-label>
                    <input matInput formControlName="phone" placeholder="Enter phone number">
                  </mat-form-field>

                  <mat-form-field appearance="outline" class="full-width">
                    <mat-label>Date of Birth</mat-label>
                    <input matInput type="date" formControlName="dateOfBirth">
                  </mat-form-field>

                  <mat-form-field appearance="outline" class="full-width">
                    <mat-label>Gender</mat-label>
                    <input matInput formControlName="gender" placeholder="Enter gender">
                  </mat-form-field>

                  <button mat-raised-button color="primary" type="submit" [disabled]="profileForm.invalid || isLoading" class="full-width">
                    {{ isLoading ? 'Updating...' : 'Update Profile' }}
                  </button>
                </form>
              </div>
            </mat-tab>

            <mat-tab label="Addresses">
              <div class="tab-content">
                <h3>Default Shipping Address</h3>
                <mat-form-field appearance="outline" class="full-width">
                  <mat-label>Shipping Address</mat-label>
                  <textarea matInput formControlName="defaultShippingAddress" rows="3" placeholder="Enter shipping address"></textarea>
                </mat-form-field>

                <h3>Default Billing Address</h3>
                <mat-form-field appearance="outline" class="full-width">
                  <mat-label>Billing Address</mat-label>
                  <textarea matInput formControlName="defaultBillingAddress" rows="3" placeholder="Enter billing address"></textarea>
                </mat-form-field>

                <button mat-raised-button color="primary" (click)="updateAddresses()" [disabled]="isLoading" class="full-width">
                  {{ isLoading ? 'Updating...' : 'Update Addresses' }}
                </button>
              </div>
            </mat-tab>

            <mat-tab label="Account">
              <div class="tab-content">
                <h3>Account Status: {{ customer?.status || 'Unknown' }}</h3>
                <p>User ID: {{ customer?.user?.id || 'Unknown' }}</p>
                <p>Created: {{ customer?.createdAt | date }}</p>
                
                <div class="action-buttons">
                  <button mat-raised-button color="warn" (click)="deactivateAccount()" class="full-width">
                    Deactivate Account
                  </button>
                </div>
              </div>
            </mat-tab>
          </mat-tab-group>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .profile-container {
      display: flex;
      justify-content: center;
      padding: 20px;
      background-color: #f5f5f5;
      min-height: 100vh;
    }
    .profile-card {
      max-width: 800px;
      width: 100%;
    }
    .tab-content {
      padding: 20px 0;
    }
    .full-width {
      width: 100%;
      margin-bottom: 16px;
    }
    .action-buttons {
      margin-top: 20px;
    }
    h3 {
      margin-top: 20px;
      margin-bottom: 10px;
      color: #333;
    }
  `]
})
export class ProfileComponent implements OnInit {
  private fb = inject(FormBuilder);
  private userService = inject(UserService);
  private route = inject(ActivatedRoute);
  private snackBar = inject(MatSnackBar);

  profileForm: FormGroup;
  customer: Customer | null = null;
  isLoading = false;

  constructor() {
    this.profileForm = this.fb.group({
      fullName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: [''],
      dateOfBirth: [''],
      gender: [''],
      defaultShippingAddress: [''],
      defaultBillingAddress: ['']
    });
  }

  ngOnInit(): void {
    const customerId = this.route.snapshot.params['id'] || 1; // Default to 1 for demo
    this.loadProfile(customerId);
  }

  loadProfile(customerId: number): void {
    this.userService.getProfile(customerId).subscribe({
      next: (customer) => {
        this.customer = customer;
        this.profileForm.patchValue({
          fullName: customer.fullName,
          email: customer.email,
          phone: customer.phone,
          dateOfBirth: customer.dateOfBirth,
          gender: customer.gender,
          defaultShippingAddress: customer.defaultShippingAddress,
          defaultBillingAddress: customer.defaultBillingAddress
        });
      },
      error: (error) => {
        this.snackBar.open('Failed to load profile', 'Close', { duration: 3000 });
      }
    });
  }

  onSubmit(): void {
    if (this.profileForm.valid && this.customer) {
      this.isLoading = true;
      const updatedCustomer = { ...this.customer, ...this.profileForm.value };
      
      this.userService.updateProfile(this.customer.id, updatedCustomer).subscribe({
        next: (customer) => {
          this.customer = customer;
          this.snackBar.open('Profile updated successfully!', 'Close', { duration: 3000 });
          this.isLoading = false;
        },
        error: (error) => {
          this.snackBar.open('Failed to update profile', 'Close', { duration: 3000 });
          this.isLoading = false;
        }
      });
    }
  }

  updateAddresses(): void {
    if (this.customer) {
      this.isLoading = true;
      const updatedCustomer = { ...this.customer, ...this.profileForm.value };
      
      this.userService.updateProfile(this.customer.id, updatedCustomer).subscribe({
        next: (customer) => {
          this.customer = customer;
          this.snackBar.open('Addresses updated successfully!', 'Close', { duration: 3000 });
          this.isLoading = false;
        },
        error: (error) => {
          this.snackBar.open('Failed to update addresses', 'Close', { duration: 3000 });
          this.isLoading = false;
        }
      });
    }
  }

  deactivateAccount(): void {
    if (confirm('Are you sure you want to deactivate your account? This action cannot be undone.')) {
      // Implementation would go here - call backend service
      this.snackBar.open('Account deactivation requested', 'Close', { duration: 3000 });
    }
  }
}
