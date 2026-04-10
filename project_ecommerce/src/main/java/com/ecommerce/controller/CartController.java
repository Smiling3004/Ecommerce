package com.ecommerce.controller;

import com.ecommerce.entity.CartItem;
import com.ecommerce.entity.User;
import com.ecommerce.service.CartService;
import com.ecommerce.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;

@RestController
@RequestMapping("/api/cart")
@CrossOrigin(origins = "*")
public class CartController {

    private final CartService cartService;
    private final UserService userService;

    public CartController(CartService cartService, UserService userService) {
        this.cartService = cartService;
        this.userService = userService;
    }

    @GetMapping("/{userId}")
    @PreAuthorize("hasRole('CUSTOMER') or hasRole('ADMIN')")
    public ResponseEntity<List<CartItem>> getUserCart(@PathVariable Long userId, org.springframework.security.core.Authentication authentication) {
        enforceOwnershipOrAdmin(userId, authentication);
        return ResponseEntity.ok(cartService.getUserCart(userId));
    }

    @PostMapping("/{userId}/add")
    @PreAuthorize("hasRole('CUSTOMER') or hasRole('ADMIN')")
    public ResponseEntity<CartItem> addToCart(
            @PathVariable Long userId,
            @RequestParam Long productId,
            @RequestParam Integer quantity,
            org.springframework.security.core.Authentication authentication) {
        enforceOwnershipOrAdmin(userId, authentication);
        return ResponseEntity.ok(cartService.addToCart(userId, productId, quantity));
    }

    @PutMapping("/item/{cartItemId}")
    @PreAuthorize("hasRole('CUSTOMER') or hasRole('ADMIN')")
    public ResponseEntity<CartItem> updateCartItemQuantity(
            @PathVariable Long cartItemId,
            @RequestParam Integer quantity) {
        CartItem updatedItem = cartService.updateCartItemQuantity(cartItemId, quantity);
        if (updatedItem == null) {
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.ok(updatedItem);
    }

    @DeleteMapping("/{userId}/remove")
    @PreAuthorize("hasRole('CUSTOMER') or hasRole('ADMIN')")
    public ResponseEntity<Void> removeFromCart(
            @PathVariable Long userId,
            @RequestParam Long productId,
            org.springframework.security.core.Authentication authentication) {
        enforceOwnershipOrAdmin(userId, authentication);
        cartService.removeFromCart(userId, productId);
        return ResponseEntity.noContent().build();
    }

    @DeleteMapping("/{userId}/clear")
    @PreAuthorize("hasRole('CUSTOMER') or hasRole('ADMIN')")
    public ResponseEntity<Void> clearCart(@PathVariable Long userId, org.springframework.security.core.Authentication authentication) {
        enforceOwnershipOrAdmin(userId, authentication);
        cartService.clearCart(userId);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/{userId}/count")
    @PreAuthorize("hasRole('CUSTOMER') or hasRole('ADMIN')")
    public ResponseEntity<Long> getCartItemCount(@PathVariable Long userId, org.springframework.security.core.Authentication authentication) {
        enforceOwnershipOrAdmin(userId, authentication);
        return ResponseEntity.ok(cartService.getCartItemCount(userId));
    }

    @GetMapping("/{userId}/total")
    @PreAuthorize("hasRole('CUSTOMER') or hasRole('ADMIN')")
    public ResponseEntity<BigDecimal> getCartTotal(@PathVariable Long userId, org.springframework.security.core.Authentication authentication) {
        enforceOwnershipOrAdmin(userId, authentication);
        return ResponseEntity.ok(cartService.getCartTotal(userId));
    }

    @GetMapping("/{userId}/check/{productId}")
    @PreAuthorize("hasRole('CUSTOMER') or hasRole('ADMIN')")
    public ResponseEntity<Boolean> isProductInCart(
            @PathVariable Long userId,
            @PathVariable Long productId,
            org.springframework.security.core.Authentication authentication) {
        enforceOwnershipOrAdmin(userId, authentication);
        return ResponseEntity.ok(cartService.isProductInCart(userId, productId));
    }

    @PostMapping("/{userId}/move-to-wishlist")
    @PreAuthorize("hasRole('CUSTOMER') or hasRole('ADMIN')")
    public ResponseEntity<Void> moveToWishlist(
            @PathVariable Long userId,
            @RequestParam Long productId,
            org.springframework.security.core.Authentication authentication) {
        enforceOwnershipOrAdmin(userId, authentication);
        cartService.moveToWishlist(userId, productId);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/item/{cartItemId}")
    @PreAuthorize("hasRole('CUSTOMER') or hasRole('ADMIN')")
    public ResponseEntity<CartItem> getCartItemById(@PathVariable Long cartItemId) {
        return ResponseEntity.ok(cartService.getCartItemById(cartItemId));
    }

    @PutMapping("/item/{cartItemId}/price")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> updateCartItemPrice(
            @PathVariable Long cartItemId,
            @RequestParam BigDecimal newPrice) {
        cartService.updateCartItemPrice(cartItemId, newPrice);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/{userId}/apply-discount")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> applyDiscount(
            @PathVariable Long userId,
            @RequestParam BigDecimal discountAmount) {
        cartService.applyDiscount(userId, discountAmount);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/{userId}/remove-discount")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> removeDiscount(@PathVariable Long userId) {
        cartService.removeDiscount(userId);
        return ResponseEntity.ok().build();
    }

    private void enforceOwnershipOrAdmin(Long userId, org.springframework.security.core.Authentication authentication) {
        if (authentication == null) {
            throw new AccessDeniedException("Unauthenticated");
        }
        boolean isAdmin = authentication.getAuthorities().stream().anyMatch(a -> a.getAuthority().equals("ROLE_ADMIN"));
        if (isAdmin) return;
        String username = authentication.getName();
        User user = userService.findByUsername(username).orElse(null);
        if (user == null || !userId.equals(user.getId())) {
            throw new AccessDeniedException("Forbidden: userId mismatch");
        }
    }
}
