package com.ecommerce.service.impl;

import com.ecommerce.entity.Product;
import com.ecommerce.entity.User;
import com.ecommerce.entity.WishlistItem;
import com.ecommerce.repository.ProductRepository;
import com.ecommerce.repository.UserRepository;
import com.ecommerce.repository.WishlistItemRepository;
import com.ecommerce.service.CartService;
import com.ecommerce.service.WishlistService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
public class WishlistServiceImpl implements WishlistService {

    private final WishlistItemRepository wishlistItemRepository;
    private final UserRepository userRepository;
    private final ProductRepository productRepository;
    private final CartService cartService;

    public WishlistServiceImpl(WishlistItemRepository wishlistItemRepository, 
                              UserRepository userRepository, 
                              ProductRepository productRepository, 
                              CartService cartService) {
        this.wishlistItemRepository = wishlistItemRepository;
        this.userRepository = userRepository;
        this.productRepository = productRepository;
        this.cartService = cartService;
    }

    @Override
    public WishlistItem addToWishlist(Long userId, Long productId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("Product not found"));

        if (isProductInWishlist(userId, productId)) {
            throw new RuntimeException("Product already in wishlist");
        }

        WishlistItem wishlistItem = new WishlistItem();
        wishlistItem.setUser(user);
        wishlistItem.setProduct(product);

        return wishlistItemRepository.save(wishlistItem);
    }

    @Override
    public List<WishlistItem> getUserWishlist(Long userId) {
        return wishlistItemRepository.findWishlistItemsByUser(userId);
    }

    @Override
    public void removeFromWishlist(Long userId, Long productId) {
        wishlistItemRepository.deleteByUserIdAndProductId(userId, productId);
    }

    @Override
    public void clearWishlist(Long userId) {
        wishlistItemRepository.deleteByUserId(userId);
    }

    @Override
    public Long getWishlistItemCount(Long userId) {
        return wishlistItemRepository.countWishlistItemsByUser(userId);
    }

    @Override
    public boolean isProductInWishlist(Long userId, Long productId) {
        return wishlistItemRepository.existsByUserIdAndProductId(userId, productId);
    }

    @Override
    public void moveToCart(Long userId, Long productId) {
        // Remove from wishlist
        removeFromWishlist(userId, productId);
        
        // Add to cart
        cartService.addToCart(userId, productId, 1);
    }

    @Override
    public List<WishlistItem> getWishlistItemsByUser(Long userId) {
        return wishlistItemRepository.findWishlistItemsByUser(userId);
    }

    @Override
    public WishlistItem getWishlistItemById(Long wishlistItemId) {
        return wishlistItemRepository.findById(wishlistItemId)
                .orElseThrow(() -> new RuntimeException("Wishlist item not found"));
    }

    @Override
    public void addMultipleToWishlist(Long userId, List<Long> productIds) {
        for (Long productId : productIds) {
            try {
                addToWishlist(userId, productId);
            } catch (Exception e) {
                // Log error but continue with other products
                System.err.println("Failed to add product " + productId + " to wishlist: " + e.getMessage());
            }
        }
    }

    @Override
    public void removeMultipleFromWishlist(Long userId, List<Long> productIds) {
        for (Long productId : productIds) {
            removeFromWishlist(userId, productId);
        }
    }
}
