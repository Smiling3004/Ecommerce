package com.ecommerce.service;

import com.ecommerce.entity.CartItem;

import java.math.BigDecimal;
import java.util.List;

public interface CartService {

    CartItem addToCart(Long userId, Long productId, Integer quantity);
    
    List<CartItem> getUserCart(Long userId);
    
    CartItem updateCartItemQuantity(Long cartItemId, Integer quantity);
    
    void removeFromCart(Long userId, Long productId);
    
    void clearCart(Long userId);
    
    Long getCartItemCount(Long userId);
    
    BigDecimal getCartTotal(Long userId);
    
    boolean isProductInCart(Long userId, Long productId);
    
    void moveToWishlist(Long userId, Long productId);
    
    List<CartItem> getCartItemsByUser(Long userId);
    
    CartItem getCartItemById(Long cartItemId);
    
    void updateCartItemPrice(Long cartItemId, BigDecimal newPrice);
    
    void applyDiscount(Long userId, BigDecimal discountAmount);
    
    void removeDiscount(Long userId);
}
