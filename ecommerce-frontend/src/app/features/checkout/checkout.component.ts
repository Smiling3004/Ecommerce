import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { NavigationComponent } from '../navigation/navigation.component';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule, NavigationComponent],
  template: `
    <app-navigation></app-navigation>
    
    <div class="checkout-container">
      <div class="checkout-content">
        <h1>Checkout</h1>
        
        <mat-card class="checkout-card">
          <mat-card-header>
            <mat-card-title>Order Summary</mat-card-title>
          </mat-card-header>
          <mat-card-content>
            <p>Checkout functionality will be implemented here.</p>
            <p>This will include:</p>
            <ul>
              <li>Shipping address form</li>
              <li>Payment method selection</li>
              <li>Order review</li>
              <li>Confirmation</li>
            </ul>
          </mat-card-content>
          <mat-card-actions>
            <button mat-raised-button color="primary">
              <mat-icon>payment</mat-icon>
              Complete Order
            </button>
          </mat-card-actions>
        </mat-card>
      </div>
    </div>
  `,
  styles: [`
    .checkout-container {
      padding-top: 64px;
      min-height: 100vh;
      background-color: #f5f5f5;
    }
    
    .checkout-content {
      max-width: 800px;
      margin: 0 auto;
      padding: 40px 20px;
    }
    
    .checkout-content h1 {
      text-align: center;
      margin-bottom: 30px;
      color: #333;
    }
    
    .checkout-card {
      margin-bottom: 20px;
    }
    
    .checkout-card ul {
      padding-left: 20px;
    }
    
    .checkout-card li {
      margin-bottom: 8px;
    }
  `]
})
export class CheckoutComponent {
  // Checkout logic will be implemented here
}
