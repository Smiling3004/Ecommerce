package com.ecommerce.service.impl;

import com.ecommerce.entity.Product;
import com.ecommerce.repository.ProductRepository;
import com.ecommerce.service.ProductService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

@Service
@Transactional
public class ProductServiceImpl implements ProductService {

    private final ProductRepository productRepository;

    public ProductServiceImpl(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

//    @Override
//    public Product createProduct(Product product) {
//        if (product.getSku() != null && productRepository.findBySku(product.getSku()).isPresent()) {
//            throw new RuntimeException("Product with SKU " + product.getSku() + " already exists");
//        }
//        return productRepository.save(product);
//    }
    @Override
    public Product createProduct(Product product) {
        if (product.getSku() != null && productRepository.findBySku(product.getSku()).isPresent()) {
            throw new RuntimeException("Product with SKU " + product.getSku() + " already exists");
        }

        if (product.getPrice() == null) product.setPrice(BigDecimal.ZERO);
        if (product.getOriginalPrice() == null) product.setOriginalPrice(product.getPrice());
        if (product.getStockQuantity() == null) product.setStockQuantity(0);

        if (product.getStatus() == null) {
            product.setStatus(product.getStockQuantity() > 0 ? Product.ProductStatus.ACTIVE : Product.ProductStatus.OUT_OF_STOCK);
        }

        // set createdAt if field exists in entity (skip if you have @PrePersist)
        // product.setCreatedAt(Instant.now());

        return productRepository.save(product);
    }


    @Override
    public Optional<Product> findById(Long id) {
        return productRepository.findById(id);
    }

    @Override
    public Optional<Product> findBySku(String sku) {
        return productRepository.findBySku(sku);
    }

    @Override
    public List<Product> findAllProducts() {
        return productRepository.findAll();
    }

    @Override
    public Page<Product> findAllProducts(Pageable pageable) {
        return productRepository.findAll(pageable);
    }

    @Override
    public List<Product> findByCategory(String category) {
        return productRepository.findByCategory(category);
    }

    @Override
    public List<Product> findByBrand(String brand) {
        return productRepository.findByBrand(brand);
    }

    @Override
    public List<Product> findByStatus(Product.ProductStatus status) {
        return productRepository.findByStatus(status);
    }

    @Override
    public List<Product> findBySellerId(Long sellerId) {
        return productRepository.findBySellerId(sellerId);
    }

    @Override
    public List<Product> findByPriceRange(BigDecimal minPrice, BigDecimal maxPrice) {
        return productRepository.findByPriceRange(minPrice, maxPrice);
    }

    @Override
    public List<Product> findAvailableProducts() {
        return productRepository.findAvailableProducts();
    }

    @Override
    public Page<Product> searchProducts(String keyword, Pageable pageable) {
        return productRepository.searchProducts(keyword, pageable);
    }

    @Override
    public List<String> findAllCategories() {
        return productRepository.findAllCategories();
    }

    @Override
    public List<String> findAllBrands() {
        return productRepository.findAllBrands();
    }

    @Override
    public List<Product> findByMinimumRating(Double minRating) {
        return productRepository.findByMinimumRating(minRating);
    }

    @Override
    public Page<Product> findLatestProducts(Pageable pageable) {
        return productRepository.findLatestProducts(pageable);
    }

    @Override
    public List<Product> findLowStockProducts(Integer threshold) {
        return productRepository.findLowStockProducts(threshold);
    }

    @Override
    public Product updateProduct(Long id, Product productDetails) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found"));

        product.setName(productDetails.getName());
        product.setDescription(productDetails.getDescription());
        product.setPrice(productDetails.getPrice());
        product.setOriginalPrice(productDetails.getOriginalPrice());
        product.setStockQuantity(productDetails.getStockQuantity());
        product.setCategory(productDetails.getCategory());
        product.setBrand(productDetails.getBrand());
        product.setImageUrl(productDetails.getImageUrl());
        product.setStatus(productDetails.getStatus());

        return productRepository.save(product);
    }

    @Override
    public void deleteProduct(Long id) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found"));
        product.setStatus(Product.ProductStatus.DISCONTINUED);
        productRepository.save(product);
    }

    @Override
    public void updateStock(Long productId, Integer quantity) {
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("Product not found"));
        product.setStockQuantity(quantity);
        if (quantity <= 0) {
            product.setStatus(Product.ProductStatus.OUT_OF_STOCK);
        }
        productRepository.save(product);
    }

    @Override
    public void updateProductStatus(Long productId, Product.ProductStatus status) {
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("Product not found"));
        product.setStatus(status);
        productRepository.save(product);
    }

    @Override
    public List<Product> getFeaturedProducts() {
        // Implementation for featured products (e.g., high rating, good stock)
        return productRepository.findByMinimumRating(4.0);
    }

    @Override
    public List<Product> getDiscountedProducts() {
        // Implementation for discounted products (price < original price)
        return productRepository.findAll().stream()
                .filter(p -> p.getOriginalPrice() != null && p.getPrice().compareTo(p.getOriginalPrice()) < 0)
                .toList();
    }
}
