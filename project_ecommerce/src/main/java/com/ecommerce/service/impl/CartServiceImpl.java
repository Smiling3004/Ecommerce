package com.ecommerce.service.impl;

import com.ecommerce.entity.CartItem;
import com.ecommerce.entity.Product;
import com.ecommerce.entity.User;
import com.ecommerce.entity.WishlistItem;
import com.ecommerce.repository.CartItemRepository;
import com.ecommerce.repository.ProductRepository;
import com.ecommerce.repository.UserRepository;
import com.ecommerce.repository.WishlistItemRepository;
import com.ecommerce.service.CartService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

@Service
@Transactional
public class CartServiceImpl implements CartService {

    private final CartItemRepository cartItemRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;
    private final WishlistItemRepository wishlistItemRepository;

    // Manual constructor since @RequiredArgsConstructor is not working
    public CartServiceImpl(CartItemRepository cartItemRepository, 
                          ProductRepository productRepository, 
                          UserRepository userRepository, 
                          WishlistItemRepository wishlistItemRepository) {
        this.cartItemRepository = cartItemRepository;
        this.productRepository = productRepository;
        this.userRepository = userRepository;
        this.wishlistItemRepository = wishlistItemRepository;
    }

    @Override
    public CartItem addToCart(Long userId, Long productId, Integer quantity) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("Product not found"));

        if (product.getStockQuantity() < quantity) {
            throw new RuntimeException("Insufficient stock");
        }

        // Check if product already exists in cart
        CartItem existingItem = cartItemRepository.findByUserIdAndProductId(userId, productId).orElse(null);
        
        if (existingItem != null) {
            existingItem.setQuantity(existingItem.getQuantity() + quantity);
            return cartItemRepository.save(existingItem);
        } else {
            CartItem cartItem = new CartItem();
            cartItem.setUser(user);
            cartItem.setProduct(product);
            cartItem.setQuantity(quantity);
            cartItem.setUnitPrice(product.getPrice());
            return cartItemRepository.save(cartItem);
        }
    }

    @Override
    public List<CartItem> getUserCart(Long userId) {
        return cartItemRepository.findCartItemsByUser(userId);
    }

    @Override
    public CartItem updateCartItemQuantity(Long cartItemId, Integer quantity) {
        CartItem cartItem = cartItemRepository.findById(cartItemId)
                .orElseThrow(() -> new RuntimeException("Cart item not found"));
        
        if (quantity <= 0) {
            cartItemRepository.delete(cartItem);
            return null;
        }
        
        if (cartItem.getProduct().getStockQuantity() < quantity) {
            throw new RuntimeException("Insufficient stock");
        }
        
        cartItem.setQuantity(quantity);
        return cartItemRepository.save(cartItem);
    }

    @Override
    public void removeFromCart(Long userId, Long productId) {
        cartItemRepository.deleteByUserIdAndProductId(userId, productId);
    }

    @Override
    public void clearCart(Long userId) {
        cartItemRepository.deleteByUserId(userId);
    }

    @Override
    public Long getCartItemCount(Long userId) {
        return cartItemRepository.countCartItemsByUser(userId);
    }

    @Override
    public BigDecimal getCartTotal(Long userId) {
        Double total = cartItemRepository.getCartTotalByUser(userId);
        return total != null ? BigDecimal.valueOf(total) : BigDecimal.ZERO;
    }

    @Override
    public boolean isProductInCart(Long userId, Long productId) {
        return cartItemRepository.existsByUserIdAndProductId(userId, productId);
    }

    @Override
    public void moveToWishlist(Long userId, Long productId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("Product not found"));

        // Remove from cart
        cartItemRepository.deleteByUserIdAndProductId(userId, productId);

        // Add to wishlist if not already there
        if (!wishlistItemRepository.existsByUserIdAndProductId(userId, productId)) {
            WishlistItem wishlistItem = new WishlistItem();
            wishlistItem.setUser(user);
            wishlistItem.setProduct(product);
            wishlistItemRepository.save(wishlistItem);
        }
    }

    @Override
    public List<CartItem> getCartItemsByUser(Long userId) {
        return cartItemRepository.findCartItemsByUser(userId);
    }

    @Override
    public CartItem getCartItemById(Long cartItemId) {
        return cartItemRepository.findById(cartItemId)
                .orElseThrow(() -> new RuntimeException("Cart item not found"));
    }

    @Override
    public void updateCartItemPrice(Long cartItemId, BigDecimal newPrice) {
        CartItem cartItem = cartItemRepository.findById(cartItemId)
                .orElseThrow(() -> new RuntimeException("Cart item not found"));
        cartItem.setUnitPrice(newPrice);
        cartItemRepository.save(cartItem);
    }

    @Override
    public void applyDiscount(Long userId, BigDecimal discountAmount) {
        // Implementation for applying discount to cart
        // This would typically involve updating cart items or applying a discount code
    }

    @Override
    public void removeDiscount(Long userId) {
        // Implementation for removing discount from cart
    }
}
