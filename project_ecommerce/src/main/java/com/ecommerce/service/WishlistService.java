package com.ecommerce.service;

import com.ecommerce.entity.WishlistItem;

import java.util.List;

public interface WishlistService {

    WishlistItem addToWishlist(Long userId, Long productId);
    
    List<WishlistItem> getUserWishlist(Long userId);
    
    void removeFromWishlist(Long userId, Long productId);
    
    void clearWishlist(Long userId);
    
    Long getWishlistItemCount(Long userId);
    
    boolean isProductInWishlist(Long userId, Long productId);
    
    void moveToCart(Long userId, Long productId);
    
    List<WishlistItem> getWishlistItemsByUser(Long userId);
    
    WishlistItem getWishlistItemById(Long wishlistItemId);
    
    void addMultipleToWishlist(Long userId, List<Long> productIds);
    
    void removeMultipleFromWishlist(Long userId, List<Long> productIds);
}
