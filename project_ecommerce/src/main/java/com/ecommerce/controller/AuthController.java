package com.ecommerce.controller;

import com.ecommerce.dto.AuthRequest;
import com.ecommerce.dto.AuthResponse;
import com.ecommerce.dto.UserRegistrationRequest;
import com.ecommerce.entity.User;
import com.ecommerce.security.JwtTokenProvider;
import com.ecommerce.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

	private final UserService userService;
	private final AuthenticationManager authenticationManager;
	private final JwtTokenProvider jwtTokenProvider;

	public AuthController(UserService userService,
			AuthenticationManager authenticationManager,
			JwtTokenProvider jwtTokenProvider) {
		this.userService = userService;
		this.authenticationManager = authenticationManager;
		this.jwtTokenProvider = jwtTokenProvider;
	}

	@PostMapping("/login")
	public ResponseEntity<AuthResponse> login(@RequestBody AuthRequest authRequest) {
		try {
			Authentication authentication = authenticationManager.authenticate(
					new UsernamePasswordAuthenticationToken(authRequest.getUsername(), authRequest.getPassword())
			);

			String token = jwtTokenProvider.generateToken(authentication);
			User user = userService.findByUsername(authRequest.getUsername()).orElse(null);

			AuthResponse response = new AuthResponse();
			response.setToken(token);
			response.setUsername(authRequest.getUsername());
			response.setRole(user != null ? user.getRole().name() : "USER");
			response.setUserId(user != null ? user.getId() : null);
			response.setMessage("Login successful");
			return ResponseEntity.ok(response);
		} catch (Exception e) {
			AuthResponse response = new AuthResponse();
			response.setUsername(authRequest.getUsername());
			response.setRole("N/A");
			response.setMessage("Login failed: " + e.getMessage());
			return ResponseEntity.badRequest().body(response);
		}
	}

	@PostMapping("/register")
	public ResponseEntity<AuthResponse> register(@RequestBody UserRegistrationRequest request) {
		try {
			User user = userService.registerUser(request);
			// authenticate to issue token after successful registration
			Authentication authentication = authenticationManager.authenticate(
					new UsernamePasswordAuthenticationToken(request.getUsername(), request.getPassword())
			);
			String token = jwtTokenProvider.generateToken(authentication);

			AuthResponse response = new AuthResponse();
			response.setUsername(user.getUsername());
			response.setRole(user.getRole().name());
			response.setUserId(user.getId());
			response.setToken(token);
			response.setMessage("Registration successful");
			return ResponseEntity.ok(response);
		} catch (Exception e) {
			AuthResponse response = new AuthResponse();
			response.setUsername(request.getUsername());
			response.setRole("N/A");
			response.setMessage("Registration failed: " + e.getMessage());
			return ResponseEntity.badRequest().body(response);
		}
	}

	@PostMapping("/logout")
	public ResponseEntity<AuthResponse> logout() {
		AuthResponse response = new AuthResponse();
		response.setMessage("Logout successful");
		return ResponseEntity.ok(response);
	}
}
