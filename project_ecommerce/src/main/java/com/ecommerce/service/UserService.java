package com.ecommerce.service;

import com.ecommerce.dto.UserRegistrationRequest;
import com.ecommerce.entity.User;
import org.springframework.security.core.userdetails.UserDetailsService;

import java.util.List;
import java.util.Optional;

public interface UserService extends UserDetailsService {

    User registerUser(UserRegistrationRequest request);
    
    Optional<User> findByUsername(String username);
    
    Optional<User> findByEmail(String email);
    
    Optional<User> findById(Long id);
    
    List<User> findAllUsers();
    
    List<User> findUsersByRole(User.Role role);
    
    User updateUser(Long id, User user);
    
    void deleteUser(Long id);
    
    boolean existsByUsername(String username);
    
    boolean existsByEmail(String email);
    
    List<User> searchUsers(String keyword);
    
    void changePassword(Long userId, String oldPassword, String newPassword);
    
    void toggleUserStatus(Long userId);
    
    void lockUserAccount(Long userId);
    
    void unlockUserAccount(Long userId);
}
