// import { Component, inject } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
// import { Router } from '@angular/router';
// import { MatCardModule } from '@angular/material/card';
// import { MatFormFieldModule } from '@angular/material/form-field';
// import { MatInputModule } from '@angular/material/input';
// import { MatButtonModule } from '@angular/material/button';
// import { MatSelectModule } from '@angular/material/select';
// import { MatSnackBar } from '@angular/material/snack-bar';
// import { AuthService } from '../../../services/auth.service';

// @Component({
//   selector: 'app-register',
//   standalone: true,
//   imports: [CommonModule, ReactiveFormsModule, MatCardModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatSelectModule],
//   template: `
//     <div class="register-container">
//       <mat-card class="register-card">
//         <mat-card-header>
//           <mat-card-title>Register</mat-card-title>
//         </mat-card-header>
//         <mat-card-content>
//           <form [formGroup]="registerForm" (ngSubmit)="onSubmit()">
//             <mat-form-field appearance="outline" class="full-width">
//               <mat-label>Username</mat-label>
//               <input matInput formControlName="username" placeholder="Enter username">
//               <mat-error *ngIf="registerForm.get('username')?.hasError('required')">
//                 Username is required
//               </mat-error>
//               <mat-error *ngIf="registerForm.get('username')?.hasError('minlength')">
//                 Username must be at least 3 characters
//               </mat-error>
//             </mat-form-field>

//             <mat-form-field appearance="outline" class="full-width">
//               <mat-label>Email</mat-label>
//               <input matInput type="email" formControlName="email" placeholder="Enter email">
//               <mat-error *ngIf="registerForm.get('email')?.hasError('required')">
//                 Email is required
//               </mat-error>
//               <mat-error *ngIf="registerForm.get('email')?.hasError('email')">
//                 Please enter a valid email
//               </mat-error>
//             </mat-form-field>

//             <mat-form-field appearance="outline" class="full-width">
//               <mat-label>Password</mat-label>
//               <input matInput type="password" formControlName="password" placeholder="Enter password">
//               <mat-error *ngIf="registerForm.get('password')?.hasError('required')">
//                 Password is required
//               </mat-error>
//               <mat-error *ngIf="registerForm.get('password')?.hasError('minlength')">
//                 Password must be at least 6 characters
//               </mat-error>
//             </mat-form-field>

//             <mat-form-field appearance="outline" class="full-width">
//               <mat-label>First Name</mat-label>
//               <input matInput formControlName="firstName" placeholder="Enter first name">
//               <mat-error *ngIf="registerForm.get('firstName')?.hasError('required')">
//                 First name is required
//               </mat-error>
//             </mat-form-field>

//             <mat-form-field appearance="outline" class="full-width">
//               <mat-label>Last Name</mat-label>
//               <input matInput formControlName="lastName" placeholder="Enter last name">
//               <mat-error *ngIf="registerForm.get('lastName')?.hasError('required')">
//                 Last name is required
//               </mat-error>
//             </mat-form-field>

//             <mat-form-field appearance="outline" class="full-width">
//               <mat-label>Phone</mat-label>
//               <input matInput formControlName="phone" placeholder="Enter phone number">
//             </mat-form-field>

//             <mat-form-field appearance="outline" class="full-width">
//               <mat-label>Role</mat-label>
//               <mat-select formControlName="role">
//                 <mat-option value="CUSTOMER">Customer</mat-option>
//                 <mat-option value="ADMIN">Admin</mat-option>
//                 <mat-option value="SELLER">Seller</mat-option>
//               </mat-select>
//               <mat-error *ngIf="registerForm.get('role')?.hasError('required')">
//                 Role is required
//               </mat-error>
//             </mat-form-field>

//             <button mat-raised-button color="primary" type="submit" [disabled]="registerForm.invalid || isLoading" class="full-width">
//               {{ isLoading ? 'Registering...' : 'Register' }}
//             </button>
//           </form>
//         </mat-card-content>
//         <mat-card-actions>
//           <button mat-button routerLink="/login">Already have an account? Login</button>
//         </mat-card-actions>
//       </mat-card>
//     </div>
//   `,
//   styles: [`
//     .register-container {
//       display: flex;
//       justify-content: center;
//       align-items: center;
//       min-height: 100vh;
//       background-color: #f5f5f5;
//       padding: 20px;
//     }
//     .register-card {
//       max-width: 500px;
//       width: 100%;
//     }
//     .full-width {
//       width: 100%;
//       margin-bottom: 16px;
//     }
//     mat-card-actions {
//       text-align: center;
//     }
//   `]
// })
// export class RegisterComponent {
//   private fb = inject(FormBuilder);
//   private authService = inject(AuthService);
//   private router = inject(Router);
//   private snackBar = inject(MatSnackBar);

//   registerForm: FormGroup;
//   isLoading = false;

//   constructor() {
//     this.registerForm = this.fb.group({
//       username: ['', [Validators.required, Validators.minLength(3)]],
//       email: ['', [Validators.required, Validators.email]],
//       password: ['', [Validators.required, Validators.minLength(6)]],
//       firstName: ['', Validators.required],
//       lastName: ['', Validators.required],
//       phone: [''],
//       role: ['CUSTOMER', Validators.required]
//     });
//   }

//   onSubmit(): void {
//     if (this.registerForm.valid) {
//       this.isLoading = true;
//       this.authService.register(this.registerForm.value).subscribe({
//         next: (response) => {
//           this.snackBar.open('Registration successful! Please login.', 'Close', { duration: 3000 });
//           this.router.navigate(['/login']);
//         },
//         error: (error) => {
//           this.snackBar.open(error.error?.message || 'Registration failed', 'Close', { duration: 3000 });
//           this.isLoading = false;
//         }
//       });
//     }
//   }
// }


import { Component, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule
  ],
  template: `
    <div class="register-container">
      <mat-card class="register-card">
        <mat-card-header>
          <mat-card-title>Register</mat-card-title>
        </mat-card-header>
        <mat-card-content>
          <form [formGroup]="registerForm" (ngSubmit)="onSubmit()">
            <!-- Username -->
            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Username</mat-label>
              <input matInput formControlName="username" placeholder="Enter username">
              <mat-error *ngIf="registerForm.get('username')?.hasError('required')">
                Username is required
              </mat-error>
              <mat-error *ngIf="registerForm.get('username')?.hasError('minlength')">
                Username must be at least 3 characters
              </mat-error>
            </mat-form-field>

            <!-- Email -->
            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Email</mat-label>
              <input matInput type="email" formControlName="email" placeholder="Enter email">
              <mat-error *ngIf="registerForm.get('email')?.hasError('required')">
                Email is required
              </mat-error>
              <mat-error *ngIf="registerForm.get('email')?.hasError('email')">
                Please enter a valid email
              </mat-error>
            </mat-form-field>

            <!-- Password -->
            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Password</mat-label>
              <input matInput type="password" formControlName="password" placeholder="Enter password">
              <mat-error *ngIf="registerForm.get('password')?.hasError('required')">
                Password is required
              </mat-error>
              <mat-error *ngIf="registerForm.get('password')?.hasError('minlength')">
                Password must be at least 6 characters
              </mat-error>
            </mat-form-field>

            <!-- First Name -->
            <mat-form-field appearance="outline" class="full-width">
              <mat-label>First Name</mat-label>
              <input matInput formControlName="firstName" placeholder="Enter first name">
              <mat-error *ngIf="registerForm.get('firstName')?.hasError('required')">
                First name is required
              </mat-error>
            </mat-form-field>

            <!-- Last Name -->
            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Last Name</mat-label>
              <input matInput formControlName="lastName" placeholder="Enter last name">
              <mat-error *ngIf="registerForm.get('lastName')?.hasError('required')">
                Last name is required
              </mat-error>
            </mat-form-field>

            <!-- Phone -->
            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Phone</mat-label>
              <input matInput formControlName="phone" placeholder="Enter phone number">
            </mat-form-field>

            <!-- Role -->
            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Role</mat-label>
              <mat-select formControlName="role">
                <mat-option value="CUSTOMER">Customer</mat-option>
                <mat-option value="ADMIN">Admin</mat-option>
                <mat-option value="SELLER">Seller</mat-option>
              </mat-select>
              <mat-error *ngIf="registerForm.get('role')?.hasError('required')">
                Role is required
              </mat-error>
            </mat-form-field>

            <!-- Submit Button -->
            <button mat-raised-button color="primary" type="submit" 
                    [disabled]="registerForm.invalid || isLoading" class="full-width">
              {{ isLoading ? 'Registering...' : 'Register' }}
            </button>
          </form>
        </mat-card-content>
        <mat-card-actions>
          <button mat-button routerLink="/login">Already have an account? Login</button>
        </mat-card-actions>
      </mat-card>
    </div>
  `,
  styles: [`
    .register-container {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      background-color: #f5f5f5;
      padding: 20px;
    }
    .register-card {
      max-width: 500px;
      width: 100%;
    }
    .full-width {
      width: 100%;
      margin-bottom: 16px;
    }
    mat-card-actions {
      text-align: center;
    }
  `]
})
export class RegisterComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);
  private snackBar = inject(MatSnackBar);
  private cdr = inject(ChangeDetectorRef); // <-- fix NG0100

  registerForm: FormGroup;
  isLoading = false;

  constructor() {
    this.registerForm = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      phone: [''],
      role: ['CUSTOMER', Validators.required]
    });
  }

  onSubmit(): void {
    if (this.registerForm.valid) {
      this.isLoading = true;
      this.cdr.detectChanges(); // <-- notify Angular immediately

      this.authService.register(this.registerForm.value).subscribe({
        next: (response) => {
          this.snackBar.open('Registration successful! Please login.', 'Close', { duration: 3000 });
          this.router.navigate(['/login']);
        },
        error: (error) => {
          this.snackBar.open(error.error?.message || 'Registration failed', 'Close', { duration: 3000 });
          this.isLoading = false;
          this.cdr.detectChanges(); // <-- update template
        }
      });
    }
  }
}
