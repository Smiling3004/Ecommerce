import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { Customer } from '../../models/customer.model';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-customers',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <h2>Customers</h2>

    <form [formGroup]="form" (ngSubmit)="save()" style="display:grid; gap:.5rem; max-width:420px; margin-bottom:1rem;">
      <h3>{{ editingId ? 'Update Customer' : 'Register Customer' }}</h3>
      <input placeholder="Name" formControlName="name" required />
      <input placeholder="Email" formControlName="email" [readonly]="!!editingId" required />
      <input placeholder="Phone" formControlName="phone" />
      <input placeholder="Address" formControlName="address" />
      <div>
        <button type="submit" [disabled]="form.invalid">{{ editingId ? 'Update' : 'Register' }}</button>
        <button type="button" (click)="resetForm()" *ngIf="editingId">Cancel</button>
      </div>
    </form>

    <button (click)="reload()">Reload</button>

    <ul>
      <li *ngFor="let c of customers">
        {{ c.name }} ({{ c.email }}) - Active: {{ c.active }}
        <button (click)="edit(c)">Edit</button>
        <button (click)="deactivate(c)" [disabled]="c.active===false">Deactivate</button>
      </li>
    </ul>
  `
})
export class CustomersComponent implements OnInit {
  private api = inject(ApiService);
  private fb = inject(FormBuilder);
  customers: Customer[] = [];
  form: FormGroup = this.fb.group({
    name: ['', Validators.required],
    email: ['', Validators.required],
    phone: [''],
    address: ['']
  });
  editingId: number | null = null;

  ngOnInit(): void {
    this.reload();
  }

  reload(): void {
    this.api.getAllCustomers().subscribe(customers => (this.customers = customers));
  }

  edit(c: Customer): void {
    this.editingId = c.id ?? null;
    this.form.patchValue({ name: c.name, email: c.email, phone: c.phone ?? '', address: c.address ?? '' });
  }

  resetForm(): void {
    this.editingId = null;
    this.form.reset({ name: '', email: '', phone: '', address: '' });
  }

  save(): void {
    const value = this.form.value as Customer;
    if (this.editingId) {
      this.api.updateCustomer(this.editingId, value).subscribe(() => {
        this.resetForm();
        this.reload();
      });
    } else {
      this.api.registerCustomer(value).subscribe(() => {
        this.resetForm();
        this.reload();
      });
    }
  }

  deactivate(c: Customer): void {
    if (!c.id) return;
    this.api.deactivateCustomer(c.id).subscribe(() => this.reload());
  }
}
