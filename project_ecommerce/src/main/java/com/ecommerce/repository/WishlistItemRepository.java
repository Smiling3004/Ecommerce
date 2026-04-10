package com.ecommerce.repository;

import com.ecommerce.entity.WishlistItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface WishlistItemRepository extends JpaRepository<WishlistItem, Long> {

    List<WishlistItem> findByUserId(Long userId);
    
    Optional<WishlistItem> findByUserIdAndProductId(Long userId, Long productId);
    
    @Query("SELECT wi FROM WishlistItem wi WHERE wi.user.id = :userId")
    List<WishlistItem> findWishlistItemsByUser(@Param("userId") Long userId);
    
    @Query("SELECT COUNT(wi) FROM WishlistItem wi WHERE wi.user.id = :userId")
    Long countWishlistItemsByUser(@Param("userId") Long userId);
    
    @Query("SELECT wi FROM WishlistItem wi WHERE wi.user.id = :userId AND wi.product.id = :productId")
    Optional<WishlistItem> findByUserAndProduct(@Param("userId") Long userId, @Param("productId") Long productId);
    
    boolean existsByUserIdAndProductId(Long userId, Long productId);
    
    void deleteByUserIdAndProductId(Long userId, Long productId);
    
    void deleteByUserId(Long userId);
}
