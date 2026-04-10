import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { Product } from '../models/product.model';
import { Customer } from '../models/customer.model';
import { CartItem } from '../models/cart-item.model';
import { Order } from '../models/order.model';
import { WishlistItem } from '../models/wishlist-item.model';
// import { environment } from '../../environments/environment';  // <-- add this

@Injectable({ providedIn: 'root' })
export class ApiService {
  private http = inject(HttpClient);
  private readonly baseUrl = 'http://localhost:8086/api';             

  // rest of the file unchanged...

  
  // BehaviorSubject to broadcast product changes
  private productsSubject = new BehaviorSubject<Product[]>([]);
  public products$ = this.productsSubject.asObservable();

  // Products
  addProduct(product: Product): Observable<Product> {
    return this.http.post<Product>(`${this.baseUrl}/products`, product);
  }
  
  createProduct(product: Partial<Product>): Observable<Product> {
    return this.http.post<Product>(`${this.baseUrl}/products`, product).pipe(
      tap(newProduct => {
        // Add the new product to the current list and broadcast
        const currentProducts = this.productsSubject.value;
        this.productsSubject.next([...currentProducts, newProduct]);
      })
    );
  }
  
  updateProduct(id: number, product: Product): Observable<Product> {
    return this.http.put<Product>(`${this.baseUrl}/products/${id}`, product).pipe(
      tap((updatedProduct) => {
        const currentProducts = this.productsSubject.value;
        const nextProducts = currentProducts.map(p => (p.id === id ? { ...p, ...updatedProduct } : p));
        this.productsSubject.next(nextProducts);
      })
    );
  }
  deleteProduct(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/products/${id}`).pipe(
      tap(() => {
        const currentProducts = this.productsSubject.value;
        this.productsSubject.next(currentProducts.filter(p => p.id !== id));
      })
    );
  }
  getProductById(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.baseUrl}/products/${id}`);
  }
  getAllProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.baseUrl}/products`).pipe(
      tap(products => {
        this.productsSubject.next(products);
      })
    );
  }
  getPublicProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.baseUrl}/products/public`).pipe(
      tap(products => {
        this.productsSubject.next(products);
      })
    );
  }
  getProductsByCategory(category: string): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.baseUrl}/products/category/${encodeURIComponent(category)}`);
  }
  getPublicCategories(): Observable<string[]> {
    return this.http.get<string[]>(`${this.baseUrl}/products/public/categories`);
  }
  getFeaturedPublicProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.baseUrl}/products/public/featured`);
  }

  // Method to manually refresh products
  refreshProducts(): void {
    this.getAllProducts().subscribe();
  }

  // Get current products value
  getCurrentProducts(): Product[] {
    return this.productsSubject.value;
  }

  // Customers
  createCustomer(customer: Customer): Observable<Customer> {
    return this.http.post<Customer>(`${this.baseUrl}/customers`, customer);
  }
  getCustomerById(id: number): Observable<Customer> {
    return this.http.get<Customer>(`${this.baseUrl}/customers/${id}`);
  }
  getAllCustomers(): Observable<Customer[]> {
    return this.http.get<Customer[]>(`${this.baseUrl}/customers`);
  }
  updateCustomer(id: number, customer: Customer): Observable<Customer> {
    return this.http.put<Customer>(`${this.baseUrl}/customers/${id}`, customer);
  }
  deleteCustomer(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/customers/${id}`);
  }

  // Cart
  getCart(userId: number): Observable<CartItem[]> {
    return this.http.get<CartItem[]>(`${this.baseUrl}/cart/${userId}`);
  }
  addToCart(userId: number, productId: number, quantity: number): Observable<CartItem> {
    return this.http.post<CartItem>(`${this.baseUrl}/cart/${userId}/add`, null, {
      params: { productId, quantity }
    });
  }
  updateCartItemQuantity(cartItemId: number, quantity: number): Observable<CartItem | null> {
    return this.http.put<CartItem>(`${this.baseUrl}/cart/item/${cartItemId}`, null, { params: { quantity } });
  }
  removeFromCart(userId: number, productId: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/cart/${userId}/remove`, { params: { productId } });
  }
  clearCart(userId: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/cart/${userId}/clear`);
  }

  // Orders
  createOrder(userId: number, shippingAddress: string, billingAddress: string, phone: string, email: string, notes?: string): Observable<Order> {
    return this.http.post<Order>(`${this.baseUrl}/orders/${userId}/create`, null, {
      params: { shippingAddress, billingAddress, phone, email, ...(notes ? { notes } : {}) }
    });
  }
  getOrderById(id: number): Observable<Order> {
    return this.http.get<Order>(`${this.baseUrl}/orders/${id}`);
  }
  getOrdersByUser(userId: number): Observable<Order[]> {
    return this.http.get<Order[]>(`${this.baseUrl}/orders/user/${userId}`);
  }
  updateOrderStatus(id: number, status: string): Observable<Order> {
    return this.http.put<Order>(`${this.baseUrl}/orders/${id}/status`, null, { params: { status } });
  }
  updatePaymentStatus(id: number, paymentStatus: string): Observable<Order> {
    return this.http.put<Order>(`${this.baseUrl}/orders/${id}/payment-status`, null, { params: { paymentStatus } });
  }

  // Wishlist
  getWishlist(userId: number): Observable<WishlistItem[]> {
    return this.http.get<WishlistItem[]>(`${this.baseUrl}/wishlist/${userId}`);
  }
  addToWishlist(userId: number, productId: number): Observable<WishlistItem> {
    return this.http.post<WishlistItem>(`${this.baseUrl}/wishlist/${userId}/add`, null, { params: { productId } });
  }
  removeFromWishlist(userId: number, productId: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/wishlist/${userId}/remove`, { params: { productId } });
  }
  moveWishlistToCart(userId: number, productId: number): Observable<void> {
    return this.http.post<void>(`${this.baseUrl}/wishlist/${userId}/move-to-cart`, null, { params: { productId } });
  }
}
