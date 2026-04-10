import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { Order, OrderItem } from '../../models/order.model';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <h2>Orders</h2>

    <form [formGroup]="form" (ngSubmit)="place()" style="display:grid; gap:.5rem; max-width:480px; margin-bottom:1rem;">
      <h3>Place Order</h3>
      <input type="number" placeholder="Customer ID" formControlName="customerId" required />
      <input placeholder="Shipping Address" formControlName="shippingAddress" required />

      <fieldset style="display:grid; gap:.5rem;">
        <legend>Single Item</legend>
        <input type="number" placeholder="Product ID" formControlName="productId" required />
        <input type="number" placeholder="Quantity" formControlName="quantity" required />
        <input type="number" placeholder="Price" formControlName="price" required />
      </fieldset>

      <button type="submit" [disabled]="form.invalid">Place</button>
    </form>

    <button (click)="reload()">Reload</button>

    <ul>
      <li *ngFor="let o of orders">
        #{{ o.id }} - {{ o.status }} - {{ o.totalAmount | currency }} - items: {{ o.items?.length || 0 }}
        <input #st placeholder="New status" />
        <button (click)="updateStatus(o.id!, st.value)">Update Status</button>
        <button (click)="cancel(o.id!)" [disabled]="o.status?.toUpperCase()!=='PLACED'">Cancel</button>
      </li>
    </ul>
  `
})
export class OrdersComponent implements OnInit {
  private api = inject(ApiService);
  private fb = inject(FormBuilder);

  orders: Order[] = [];
  form: FormGroup = this.fb.group({
    customerId: [0, Validators.required],
    shippingAddress: ['', Validators.required],
    productId: [0, Validators.required],
    quantity: [1, Validators.required],
    price: [0, Validators.required]
  });

  ngOnInit(): void {
    this.reload();
  }

  reload(): void {
    this.api.getAllOrders().subscribe(orders => (this.orders = orders));
  }

  place(): void {
    const v = this.form.value;
    const items: OrderItem[] = [{ productId: v.productId, quantity: v.quantity, price: v.price }];
    const totalAmount = items.reduce((sum, it) => sum + it.price * it.quantity, 0);
    const order: Order = {
      customerId: v.customerId,
      shippingAddress: v.shippingAddress,
      totalAmount,
      items
    };
    this.api.placeOrder(order).subscribe(() => {
      this.reload();
      this.form.reset({ customerId: 0, shippingAddress: '', productId: 0, quantity: 1, price: 0 });
    });
  }

  updateStatus(id: number, status: string): void {
    if (!status) return;
    this.api.updateOrderStatus(id, status).subscribe(() => this.reload());
  }

  cancel(id: number): void {
    this.api.cancelOrder(id).subscribe(() => this.reload());
  }
}
