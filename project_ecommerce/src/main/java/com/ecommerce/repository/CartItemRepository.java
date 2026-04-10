package com.ecommerce.repository;

import com.ecommerce.entity.CartItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface CartItemRepository extends JpaRepository<CartItem, Long> {

    List<CartItem> findByUserId(Long userId);
    
    Optional<CartItem> findByUserIdAndProductId(Long userId, Long productId);
    
    @Query("SELECT ci FROM CartItem ci WHERE ci.user.id = :userId")
    List<CartItem> findCartItemsByUser(@Param("userId") Long userId);
    
    @Query("SELECT COUNT(ci) FROM CartItem ci WHERE ci.user.id = :userId")
    Long countCartItemsByUser(@Param("userId") Long userId);
    
    @Query("SELECT SUM(ci.totalPrice) FROM CartItem ci WHERE ci.user.id = :userId")
    Double getCartTotalByUser(@Param("userId") Long userId);
    
    void deleteByUserIdAndProductId(Long userId, Long productId);
    
    void deleteByUserId(Long userId);
    
    @Query("SELECT ci FROM CartItem ci WHERE ci.user.id = :userId AND ci.product.id = :productId")
    Optional<CartItem> findByUserAndProduct(@Param("userId") Long userId, @Param("productId") Long productId);
    
    boolean existsByUserIdAndProductId(Long userId, Long productId);
}
