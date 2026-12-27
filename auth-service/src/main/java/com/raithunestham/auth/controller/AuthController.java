package com.raithunestham.auth.controller;

import java.util.List;
import java.util.Map;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.raithunestham.auth.dto.request.AdminBootstrapRequest;
import com.raithunestham.auth.dto.request.LoginRequest;
import com.raithunestham.auth.dto.request.RegisterRequest;
import com.raithunestham.auth.dto.response.AuthResponse;
import com.raithunestham.auth.dto.response.UserResponse;
import com.raithunestham.auth.service.AdminBootstrapService;
import com.raithunestham.auth.service.AuthService;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.enums.ParameterIn;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import jakarta.validation.Valid;

@RestController
@RequestMapping("api/auth/")
public class AuthController {

	private final AuthService authService;
	private final AdminBootstrapService adminBootstrapService;

	
	public AuthController(AuthService authService, AdminBootstrapService adminBootstrapService) {
		
		this.authService = authService;
		this.adminBootstrapService = adminBootstrapService;
	}
	@Operation(
		    summary = "Test JWT Authentication",
		    security = @SecurityRequirement(name = "bearerAuth")
		)
	
	@GetMapping("/test")
	public String test() {
	    return "JWT Authentication Successful!";
	}
	@PostMapping("/register")
	public UserResponse register( @Valid @RequestBody RegisterRequest request)
	{
		return authService.register(request);
	}
	@PostMapping("/login")
	public AuthResponse login(@Valid @RequestBody LoginRequest request) {
	    return authService.login(request);
	}
	
	@Operation(
		    summary = "Farmer-only API",
		    security = @SecurityRequirement(name = "bearerAuth")
		)
	@GetMapping("/farmer-test")
	@PreAuthorize("hasRole('FARMER')")
	public String farmerTest() {
		return "welcome farmer";
	}
	
	@Operation(
		    summary = "Buyer-only API",
		    security = @SecurityRequirement(name = "bearerAuth")
		)
		@GetMapping("/buyer-test")
		@PreAuthorize("hasRole('BUYER')")
		public String buyerTest() {
		    return "Welcome Buyer! You can access buyer services.";
		}
	
	@Operation(
		    summary = "Admin-only API",
		    security = @SecurityRequirement(name = "bearerAuth")
		)
		@GetMapping("/admin-test")
		@PreAuthorize("hasRole('ADMIN')")
		public String adminTest() {
		    return "Welcome Admin! You can access admin services.";
		}
	
		@GetMapping("/admin/users")
		@PreAuthorize("hasRole('ADMIN')")
		public List<UserResponse> getAllUsers() {
		    return authService.getAllUsers();
		}
		
	@PostMapping("/bootstrap-admin")
	public String bootstrapAdmin(
	        @Valid @RequestBody AdminBootstrapRequest request,

	        @Parameter(
	            name = "X-Admin-Bootstrap-Key",
	            in = ParameterIn.HEADER,
	            required = true
	        )
	        @RequestHeader("X-Admin-Bootstrap-Key") String setupKey) {

	    return adminBootstrapService.createFirstAdmin(request, setupKey);
	}
	@PutMapping("/buyer/profile")
	@PreAuthorize("hasRole('BUYER')")
	public UserResponse updateBuyerProfile(
	        @RequestHeader("X-User-Id") Long userId,
	        @RequestBody Map<String, String> request) {

	    return authService.updateBuyerProfile(
	            userId,
	            request.get("name"),
	            request.get("phone")
	    );
	}
	
	
	
	
	 
}
