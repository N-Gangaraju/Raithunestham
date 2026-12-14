package com.raithunestham.auth.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.Operation;
import com.raithunestham.auth.dto.request.LoginRequest;
import com.raithunestham.auth.dto.request.RegisterRequest;
import com.raithunestham.auth.dto.response.AuthResponse;
import com.raithunestham.auth.dto.response.UserResponse;
import com.raithunestham.auth.service.AuthService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("api/auth/")
public class AuthController {

	private final AuthService authService;

	public AuthController(AuthService authService) {
		
		this.authService = authService;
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
	
	
	
	
	 
}
