import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { WishlistItem } from '../../models/wishlist-item.model';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-wishlist',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <h2>Wishlist</h2>

    <form [formGroup]="form" (ngSubmit)="add()" style="display:grid; gap:.5rem; max-width:420px; margin-bottom:1rem;">
      <h3>Add to Wishlist</h3>
      <input type="number" placeholder="Customer ID" formControlName="customerId" required />
      <input type="number" placeholder="Product ID" formControlName="productId" required />
      <button type="submit" [disabled]="form.invalid">Add</button>
    </form>

    <ul>
      <li *ngFor="let i of items">
        #{{ i.id }} - product: {{ i.productId }}
        <button (click)="remove(i)">Remove</button>
      </li>
    </ul>
  `
})
export class WishlistComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private api = inject(ApiService);
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);

  items: WishlistItem[] = [];
  form: FormGroup = this.fb.group({
    customerId: [0, Validators.required],
    productId: [0, Validators.required]
  });

  ngOnInit(): void {
    const customerId = Number(localStorage.getItem('user_id')) || 1;
    this.form.patchValue({ customerId });
    this.load(customerId);
  }

  load(customerId: number): void {
    this.api.getWishlist(customerId).subscribe(items => (this.items = items));
  }

  add(): void {
    const value = this.form.value as WishlistItem;
    this.api.addToWishlist(value.customerId, value.productId).subscribe(() => this.load(value.customerId));
  }

  remove(i: WishlistItem): void {
    if (!i.id) return;
    const cid = this.form.value.customerId as number;
    this.api.removeFromWishlist(cid, i.productId).subscribe(() => this.load(cid));
  }
}
