package com.ecommerce.service;

import com.ecommerce.entity.Order;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

public interface OrderService {

    Order createOrder(Long userId, String shippingAddress, String billingAddress, String phone, String email, String notes);
    
    Optional<Order> findById(Long id);
    
    Optional<Order> findByOrderNumber(String orderNumber);
    
    List<Order> findByUserId(Long userId);
    
    Page<Order> findOrdersByUser(Long userId, Pageable pageable);
    
    List<Order> findByStatus(Order.OrderStatus status);
    
    List<Order> findByPaymentStatus(Order.PaymentStatus paymentStatus);
    
    Page<Order> findOrdersByStatus(Order.OrderStatus status, Pageable pageable);
    
    List<Order> findByDateRange(LocalDateTime startDate, LocalDateTime endDate);
    
    List<Order> findByUserAndStatus(Long userId, Order.OrderStatus status);
    
    Long countOrdersByStatus(Order.OrderStatus status);
    
    Double getTotalRevenueByStatusAndDateRange(Order.OrderStatus status, LocalDateTime startDate, LocalDateTime endDate);
    
    Order updateOrderStatus(Long orderId, Order.OrderStatus status);
    
    Order updatePaymentStatus(Long orderId, Order.PaymentStatus paymentStatus);
    
    void cancelOrder(Long orderId);
    
    void shipOrder(Long orderId);
    
    void deliverOrder(Long orderId);
    
    void returnOrder(Long orderId);
    
    List<Order> getPendingOrders();
    
    List<Order> getShippedOrders();
    
    List<Order> getDeliveredOrders();
    
    List<Order> getCancelledOrders();
}
