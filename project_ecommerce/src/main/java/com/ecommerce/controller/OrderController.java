package com.ecommerce.controller;

import com.ecommerce.entity.Order;
import com.ecommerce.entity.User;
import com.ecommerce.service.OrderService;
import com.ecommerce.service.UserService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = "*")
public class OrderController {

    private final OrderService orderService;
    private final UserService userService;

    public OrderController(OrderService orderService, UserService userService) {
        this.orderService = orderService;
        this.userService = userService;
    }

    @PostMapping("/{userId}/create")
    @PreAuthorize("hasRole('CUSTOMER') or hasRole('ADMIN')")
    public ResponseEntity<Order> createOrder(
            @PathVariable Long userId,
            @RequestParam String shippingAddress,
            @RequestParam String billingAddress,
            @RequestParam String phone,
            @RequestParam String email,
            @RequestParam(required = false) String notes,
            org.springframework.security.core.Authentication authentication) {
        enforceOwnershipOrAdmin(userId, authentication);
        return ResponseEntity.ok(orderService.createOrder(userId, shippingAddress, billingAddress, phone, email, notes));
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasRole('CUSTOMER') or hasRole('ADMIN')")
    public ResponseEntity<Order> getOrderById(@PathVariable Long id) {
        return orderService.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/number/{orderNumber}")
    @PreAuthorize("hasRole('CUSTOMER') or hasRole('ADMIN')")
    public ResponseEntity<Order> getOrderByNumber(@PathVariable String orderNumber) {
        return orderService.findByOrderNumber(orderNumber)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/user/{userId}")
    @PreAuthorize("hasRole('CUSTOMER') or hasRole('ADMIN')")
    public ResponseEntity<List<Order>> getOrdersByUser(@PathVariable Long userId, org.springframework.security.core.Authentication authentication) {
        enforceOwnershipOrAdmin(userId, authentication);
        return ResponseEntity.ok(orderService.findByUserId(userId));
    }

    @GetMapping("/user/{userId}/page")
    @PreAuthorize("hasRole('CUSTOMER') or hasRole('ADMIN')")
    public ResponseEntity<Page<Order>> getOrdersByUserPaginated(
            @PathVariable Long userId,
            Pageable pageable,
            org.springframework.security.core.Authentication authentication) {
        enforceOwnershipOrAdmin(userId, authentication);
        return ResponseEntity.ok(orderService.findOrdersByUser(userId, pageable));
    }

    @GetMapping("/status/{status}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<Order>> getOrdersByStatus(@PathVariable Order.OrderStatus status) {
        return ResponseEntity.ok(orderService.findByStatus(status));
    }

    @GetMapping("/status/{status}/page")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Page<Order>> getOrdersByStatusPaginated(
            @PathVariable Order.OrderStatus status,
            Pageable pageable) {
        return ResponseEntity.ok(orderService.findOrdersByStatus(status, pageable));
    }

    @GetMapping("/payment-status/{paymentStatus}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<Order>> getOrdersByPaymentStatus(@PathVariable Order.PaymentStatus paymentStatus) {
        return ResponseEntity.ok(orderService.findByPaymentStatus(paymentStatus));
    }

    @GetMapping("/date-range")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<Order>> getOrdersByDateRange(
            @RequestParam LocalDateTime startDate,
            @RequestParam LocalDateTime endDate) {
        return ResponseEntity.ok(orderService.findByDateRange(startDate, endDate));
    }

    @GetMapping("/user/{userId}/status/{status}")
    @PreAuthorize("hasRole('CUSTOMER') or hasRole('ADMIN')")
    public ResponseEntity<List<Order>> getOrdersByUserAndStatus(
            @PathVariable Long userId,
            @PathVariable Order.OrderStatus status,
            org.springframework.security.core.Authentication authentication) {
        enforceOwnershipOrAdmin(userId, authentication);
        return ResponseEntity.ok(orderService.findByUserAndStatus(userId, status));
    }

    private void enforceOwnershipOrAdmin(Long userId, org.springframework.security.core.Authentication authentication) {
        if (authentication == null) {
            throw new AccessDeniedException("Unauthenticated");
        }
        boolean isAdmin = authentication.getAuthorities().stream().anyMatch(a -> a.getAuthority().equals("ROLE_ADMIN"));
        if (isAdmin) return;
        String username = authentication.getName();
        User user = userService.findByUsername(username).orElse(null);
        if (user == null || !userId.equals(user.getId())) {
            throw new AccessDeniedException("Forbidden: userId mismatch");
        }
    }

    @GetMapping("/count/status/{status}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Long> countOrdersByStatus(@PathVariable Order.OrderStatus status) {
        return ResponseEntity.ok(orderService.countOrdersByStatus(status));
    }

    @GetMapping("/revenue")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Double> getTotalRevenue(
            @RequestParam Order.OrderStatus status,
            @RequestParam LocalDateTime startDate,
            @RequestParam LocalDateTime endDate) {
        return ResponseEntity.ok(orderService.getTotalRevenueByStatusAndDateRange(status, startDate, endDate));
    }

    @PutMapping("/{id}/status")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Order> updateOrderStatus(
            @PathVariable Long id,
            @RequestParam Order.OrderStatus status) {
        return ResponseEntity.ok(orderService.updateOrderStatus(id, status));
    }

    @PutMapping("/{id}/payment-status")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Order> updatePaymentStatus(
            @PathVariable Long id,
            @RequestParam Order.PaymentStatus paymentStatus) {
        return ResponseEntity.ok(orderService.updatePaymentStatus(id, paymentStatus));
    }

    @PostMapping("/{id}/cancel")
    @PreAuthorize("hasRole('CUSTOMER') or hasRole('ADMIN')")
    public ResponseEntity<Void> cancelOrder(@PathVariable Long id) {
        orderService.cancelOrder(id);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/{id}/ship")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> shipOrder(@PathVariable Long id) {
        orderService.shipOrder(id);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/{id}/deliver")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> deliverOrder(@PathVariable Long id) {
        orderService.deliverOrder(id);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/{id}/return")
    @PreAuthorize("hasRole('CUSTOMER') or hasRole('ADMIN')")
    public ResponseEntity<Void> returnOrder(@PathVariable Long id) {
        orderService.returnOrder(id);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/pending")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<Order>> getPendingOrders() {
        return ResponseEntity.ok(orderService.getPendingOrders());
    }

    @GetMapping("/shipped")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<Order>> getShippedOrders() {
        return ResponseEntity.ok(orderService.getShippedOrders());
    }

    @GetMapping("/delivered")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<Order>> getDeliveredOrders() {
        return ResponseEntity.ok(orderService.getDeliveredOrders());
    }

    @GetMapping("/cancelled")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<Order>> getCancelledOrders() {
        return ResponseEntity.ok(orderService.getCancelledOrders());
    }
}
