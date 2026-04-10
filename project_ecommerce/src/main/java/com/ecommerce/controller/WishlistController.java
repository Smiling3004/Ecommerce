package com.ecommerce.controller;

import com.ecommerce.entity.User;
import com.ecommerce.entity.WishlistItem;
import com.ecommerce.service.UserService;
import com.ecommerce.service.WishlistService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/wishlist")
@CrossOrigin(origins = "*")
public class WishlistController {

    private final WishlistService wishlistService;
    private final UserService userService;

    // Manual constructor since @RequiredArgsConstructor is not working
    public WishlistController(WishlistService wishlistService, UserService userService) {
        this.wishlistService = wishlistService;
        this.userService = userService;
    }

    @GetMapping("/{userId}")
    @PreAuthorize("hasRole('CUSTOMER') or hasRole('ADMIN')")
    public ResponseEntity<List<WishlistItem>> getUserWishlist(@PathVariable Long userId, org.springframework.security.core.Authentication authentication) {
        enforceOwnershipOrAdmin(userId, authentication);
        return ResponseEntity.ok(wishlistService.getUserWishlist(userId));
    }

    @PostMapping("/{userId}/add")
    @PreAuthorize("hasRole('CUSTOMER') or hasRole('ADMIN')")
    public ResponseEntity<WishlistItem> addToWishlist(
            @PathVariable Long userId,
            @RequestParam Long productId,
            org.springframework.security.core.Authentication authentication) {
        enforceOwnershipOrAdmin(userId, authentication);
        return ResponseEntity.ok(wishlistService.addToWishlist(userId, productId));
    }

    @PostMapping("/{userId}/add-multiple")
    @PreAuthorize("hasRole('CUSTOMER') or hasRole('ADMIN')")
    public ResponseEntity<Void> addMultipleToWishlist(
            @PathVariable Long userId,
            @RequestBody List<Long> productIds,
            org.springframework.security.core.Authentication authentication) {
        enforceOwnershipOrAdmin(userId, authentication);
        wishlistService.addMultipleToWishlist(userId, productIds);
        return ResponseEntity.ok().build();
    }

    @DeleteMapping("/{userId}/remove")
    @PreAuthorize("hasRole('CUSTOMER') or hasRole('ADMIN')")
    public ResponseEntity<Void> removeFromWishlist(
            @PathVariable Long userId,
            @RequestParam Long productId,
            org.springframework.security.core.Authentication authentication) {
        enforceOwnershipOrAdmin(userId, authentication);
        wishlistService.removeFromWishlist(userId, productId);
        return ResponseEntity.noContent().build();
    }

    @DeleteMapping("/{userId}/remove-multiple")
    @PreAuthorize("hasRole('CUSTOMER') or hasRole('ADMIN')")
    public ResponseEntity<Void> removeMultipleFromWishlist(
            @PathVariable Long userId,
            @RequestBody List<Long> productIds,
            org.springframework.security.core.Authentication authentication) {
        enforceOwnershipOrAdmin(userId, authentication);
        wishlistService.removeMultipleFromWishlist(userId, productIds);
        return ResponseEntity.noContent().build();
    }

    @DeleteMapping("/{userId}/clear")
    @PreAuthorize("hasRole('CUSTOMER') or hasRole('ADMIN')")
    public ResponseEntity<Void> clearWishlist(@PathVariable Long userId, org.springframework.security.core.Authentication authentication) {
        enforceOwnershipOrAdmin(userId, authentication);
        wishlistService.clearWishlist(userId);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/{userId}/count")
    @PreAuthorize("hasRole('CUSTOMER') or hasRole('ADMIN')")
    public ResponseEntity<Long> getWishlistItemCount(@PathVariable Long userId, org.springframework.security.core.Authentication authentication) {
        enforceOwnershipOrAdmin(userId, authentication);
        return ResponseEntity.ok(wishlistService.getWishlistItemCount(userId));
    }

    @GetMapping("/{userId}/check/{productId}")
    @PreAuthorize("hasRole('CUSTOMER') or hasRole('ADMIN')")
    public ResponseEntity<Boolean> isProductInWishlist(
            @PathVariable Long userId,
            @PathVariable Long productId,
            org.springframework.security.core.Authentication authentication) {
        enforceOwnershipOrAdmin(userId, authentication);
        return ResponseEntity.ok(wishlistService.isProductInWishlist(userId, productId));
    }

    @PostMapping("/{userId}/move-to-cart")
    @PreAuthorize("hasRole('CUSTOMER') or hasRole('ADMIN')")
    public ResponseEntity<Void> moveToCart(
            @PathVariable Long userId,
            @RequestParam Long productId,
            org.springframework.security.core.Authentication authentication) {
        enforceOwnershipOrAdmin(userId, authentication);
        wishlistService.moveToCart(userId, productId);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/item/{wishlistItemId}")
    @PreAuthorize("hasRole('CUSTOMER') or hasRole('ADMIN')")
    public ResponseEntity<WishlistItem> getWishlistItemById(@PathVariable Long wishlistItemId) {
        return ResponseEntity.ok(wishlistService.getWishlistItemById(wishlistItemId));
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
