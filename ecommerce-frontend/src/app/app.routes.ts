import { Routes } from '@angular/router';
import { authGuard } from './services/auth.guard';
import { sellerGuard } from './services/seller.guard';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./features/home/home.component').then(m => m.HomeComponent) },
  { path: 'login', loadComponent: () => import('./features/auth/login/login.component').then(m => m.LoginComponent) },
  { path: 'register', loadComponent: () => import('./features/auth/register/register.component').then(m => m.RegisterComponent) },
  
  // Product routes (public)
  { path: 'products', loadComponent: () => import('./features/products/products.component').then(m => m.ProductsComponent) },
  { path: 'products/:id', loadComponent: () => import('./features/product-detail/product-detail.component').then(m => m.ProductDetailComponent) },
  
  // Customer-only routes
  { path: 'cart', loadComponent: () => import('./features/cart/cart.component').then(m => m.CartComponent), canActivate: [authGuard] },
  { path: 'checkout', loadComponent: () => import('./features/checkout/checkout.component').then(m => m.CheckoutComponent), canActivate: [authGuard] },
  { path: 'orders', loadComponent: () => import('./features/orders/orders.component').then(m => m.OrdersComponent), canActivate: [authGuard] },
  { path: 'wishlist', loadComponent: () => import('./features/wishlist/wishlist.component').then(m => m.WishlistComponent), canActivate: [authGuard] },
  
  // Seller-only routes
  { path: 'seller', loadComponent: () => import('./features/seller/dashboard/dashboard.component').then(m => m.DashboardComponent), canActivate: [sellerGuard] },
  { path: 'seller/catalog', loadComponent: () => import('./features/seller/catalog/catalog.component').then(m => m.CatalogComponent), canActivate: [sellerGuard] },
  { path: 'seller/catalog/:category', loadComponent: () => import('./features/seller/catalog/seller-products/seller-products.component').then(m => m.SellerProductsComponent), canActivate: [sellerGuard] },
  { path: 'seller/products/add/:category', loadComponent: () => import('./features/seller/products/add-product/add-product.component').then(m => m.AddProductComponent), canActivate: [sellerGuard] },
  { path: 'seller/products/:id/edit', loadComponent: () => import('./features/seller/products/edit-product/edit-product.component').then(m => m.EditProductComponent), canActivate: [sellerGuard] },
  { path: 'seller/orders', loadComponent: () => import('./features/seller/orders/seller-orders.component').then(m => m.SellerOrdersComponent), canActivate: [sellerGuard] },
  
  // Default redirect
  { path: '**', redirectTo: '' }
];
