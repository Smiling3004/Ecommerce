package com.ecommerce.service;

import com.ecommerce.entity.Product;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

public interface ProductService {

    Product createProduct(Product product);
    
    Optional<Product> findById(Long id);
    
    Optional<Product> findBySku(String sku);
    
    List<Product> findAllProducts();
    
    Page<Product> findAllProducts(Pageable pageable);
    
    List<Product> findByCategory(String category);
    
    List<Product> findByBrand(String brand);
    
    List<Product> findByStatus(Product.ProductStatus status);
    
    List<Product> findBySellerId(Long sellerId);
    
    List<Product> findByPriceRange(BigDecimal minPrice, BigDecimal maxPrice);
    
    List<Product> findAvailableProducts();
    
    Page<Product> searchProducts(String keyword, Pageable pageable);
    
    List<String> findAllCategories();
    
    List<String> findAllBrands();
    
    List<Product> findByMinimumRating(Double minRating);
    
    Page<Product> findLatestProducts(Pageable pageable);
    
    List<Product> findLowStockProducts(Integer threshold);
    
    Product updateProduct(Long id, Product productDetails);
    
    void deleteProduct(Long id);
    
    void updateStock(Long productId, Integer quantity);
    
    void updateProductStatus(Long productId, Product.ProductStatus status);
    
    List<Product> getFeaturedProducts();
    
    List<Product> getDiscountedProducts();
}
