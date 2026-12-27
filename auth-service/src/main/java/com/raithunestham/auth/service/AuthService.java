package com.raithunestham.auth.service;

import java.util.List;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.raithunestham.auth.dto.request.LoginRequest;
import com.raithunestham.auth.dto.request.RegisterRequest;
import com.raithunestham.auth.dto.response.AuthResponse;
import com.raithunestham.auth.dto.response.UserResponse;
import com.raithunestham.auth.entity.User;
import com.raithunestham.auth.enums.Role;
import com.raithunestham.auth.repository.UserRepository;

@Service
public class AuthService 
{
	private final UserRepository userRepository;
	private final PasswordEncoder passwordEncoder;
	private final JwtService jwtService;
	
	
	
	public AuthService(UserRepository userRepository, PasswordEncoder passwordEncoder, JwtService jwtService) {
		super();
		this.userRepository = userRepository;
		this.passwordEncoder = passwordEncoder;
		this.jwtService = jwtService;
	}



	public UserResponse register(RegisterRequest request)
	{
		// Allow only FARMER and BUYER registration
		if (request.getRole() != Role.FARMER &&
		    request.getRole() != Role.BUYER) {

		    throw new RuntimeException("Invalid role. Only FARMER and BUYER can register.");
		}
		
		
		if(userRepository.existsByEmail(request.getEmail()))
		{
			throw new RuntimeException("Email already registered");
		}
		User user =new User();
		user.setName(request.getName());
		user.setEmail(request.getEmail());
		user.setPassword(passwordEncoder.encode(request.getPassword()));
		user.setPhone(request.getPhone());
		user.setRole(request.getRole());
		
		User savedUser=userRepository.save(user);
		
		return new UserResponse(savedUser.getId(),
				savedUser.getName(),
				savedUser.getEmail(),
				savedUser.getPhone(),
				savedUser.getRole());
	}
	public AuthResponse login(LoginRequest request) {

	    // Step 1: Find user by email
	    User user = userRepository.findByEmail(request.getEmail())
	            .orElseThrow(() -> new RuntimeException("Invalid email or password"));

	    // Step 2: Verify password
	    if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
	        throw new RuntimeException("Invalid email or password");
	    }

	    // Step 3: Generate JWT token
	    String token = jwtService.generateToken(
	            user.getEmail(),
	            user.getId(),
	            user.getRole().name()
	    );

	    // Step 4: Prepare user response
	    UserResponse userResponse = new UserResponse(
	            user.getId(),
	            user.getName(),
	            user.getEmail(),
	            user.getPhone(),
	            user.getRole()
	    );

	    // Step 5: Return token and user details
	    return new AuthResponse(token, userResponse);
	}
	public List<UserResponse> getAllUsers() {

	    return userRepository.findAll()
	            .stream()
	            .map(user -> new UserResponse(
	                    user.getId(),
	                    user.getName(),
	                    user.getEmail(),
	                    user.getPhone(),
	                    user.getRole()
	            ))
	            .toList();
	}
	public UserResponse updateBuyerProfile(Long userId, String name, String phone) {

	    User user = userRepository.findById(userId)
	            .orElseThrow(() -> new RuntimeException("User not found"));

	    if (user.getRole() != Role.BUYER) {
	        throw new RuntimeException("Only buyers can update this profile");
	    }

	    user.setName(name);
	    user.setPhone(phone);

	    User updatedUser = userRepository.save(user);

	    return new UserResponse(
	            updatedUser.getId(),
	            updatedUser.getName(),
	            updatedUser.getEmail(),
	            updatedUser.getPhone(),
	            updatedUser.getRole()
	    );
	}
	
}
