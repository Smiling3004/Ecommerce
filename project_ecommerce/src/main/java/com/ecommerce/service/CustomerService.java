package com.ecommerce.service;

import com.ecommerce.entity.Customer;

import java.util.List;
import java.util.Optional;

public interface CustomerService {

    Customer createCustomer(Customer customer);
    
    Optional<Customer> findById(Long id);
    
    Optional<Customer> findByEmail(String email);
    
    Optional<Customer> findByUserId(Long userId);
    
    List<Customer> findAllCustomers();
    
    List<Customer> findByStatus(Customer.CustomerStatus status);
    
    List<Customer> searchCustomers(String keyword);
    
    List<Customer> findActiveCustomers();
    
    Long countCustomersByStatus(Customer.CustomerStatus status);
    
    Customer updateCustomer(Long id, Customer customerDetails);
    
    void deleteCustomer(Long id);
    
    void deactivateCustomer(Long id);
    
    void activateCustomer(Long id);
    
    void suspendCustomer(Long id);
    
    boolean existsByEmail(String email);
    
    boolean existsByUserId(Long userId);
}
