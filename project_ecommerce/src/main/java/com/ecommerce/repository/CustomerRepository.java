package com.ecommerce.repository;

import com.ecommerce.entity.Customer;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface CustomerRepository extends JpaRepository<Customer, Long> {

    Optional<Customer> findByEmail(String email);
    
    Optional<Customer> findByUserId(Long userId);
    
    List<Customer> findByStatus(Customer.CustomerStatus status);
    
    @Query("SELECT c FROM Customer c WHERE c.fullName LIKE %:keyword% OR c.email LIKE %:keyword% OR c.phone LIKE %:keyword%")
    List<Customer> searchCustomers(@Param("keyword") String keyword);
    
    @Query("SELECT c FROM Customer c WHERE c.status = :status")
    List<Customer> findActiveCustomers(@Param("status") Customer.CustomerStatus status);
    
    @Query("SELECT COUNT(c) FROM Customer c WHERE c.status = :status")
    Long countCustomersByStatus(@Param("status") Customer.CustomerStatus status);
    
    boolean existsByEmail(String email);
    
    boolean existsByUserId(Long userId);
}
