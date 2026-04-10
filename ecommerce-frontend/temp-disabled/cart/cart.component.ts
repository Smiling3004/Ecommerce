import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { CartItem } from '../../models/cart-item.model';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <h2>Cart</h2>

    <form [formGroup]="form" (ngSubmit)="add()" style="display:grid; gap:.5rem; max-width:420px; margin-bottom:1rem;">
      <h3>Add to Cart</h3>
      <input type="number" placeholder="Customer ID" formControlName="customerId" required />
      <input type="number" placeholder="Product ID" formControlName="productId" required />
      <input type="number" placeholder="Quantity" formControlName="quantity" required />
      <button type="submit" [disabled]="form.invalid">Add</button>
    </form>

    <ul>
      <li *ngFor="let i of items">
        #{{ i.id }} - product: {{ i.productId }} - qty: {{ i.quantity }}
        <button (click)="updateQty(i, i.quantity + 1)">+</button>
        <button (click)="updateQty(i, i.quantity - 1)" [disabled]="i.quantity<=1">-</button>
        <button (click)="remove(i)">Remove</button>
      </li>
    </ul>
  `
})
export class CartComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private api = inject(ApiService);
  private fb = inject(FormBuilder);

  items: CartItem[] = [];
  form: FormGroup = this.fb.group({
    customerId: [0, Validators.required],
    productId: [0, Validators.required],
    quantity: [1, Validators.required]
  });

  ngOnInit(): void {
    const customerId = Number(this.route.snapshot.paramMap.get('customerId'));
    if (!Number.isNaN(customerId)) {
      this.form.patchValue({ customerId });
      this.load(customerId);
    }
  }

  load(customerId: number): void {
    this.api.getCartItems(customerId).subscribe(items => (this.items = items));
  }

  add(): void {
    const value = this.form.value as CartItem;
    this.api.addToCart(value).subscribe(() => this.load(value.customerId));
  }

  updateQty(i: CartItem, qty: number): void {
    if (!i.id) return;
    this.api.updateCartItemQuantity(i.id, qty).subscribe(() => this.load(i.customerId));
  }

  remove(i: CartItem): void {
    if (!i.id) return;
    this.api.removeFromCart(i.id).subscribe(() => this.load(i.customerId));
  }
}
