package com.raithunestham.auth.security;

import java.io.IOException;
import java.util.List;

import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import com.raithunestham.auth.entity.User;
import com.raithunestham.auth.repository.UserRepository;
import com.raithunestham.auth.service.JwtService;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@Component
public class JwtAuthenticationFilter extends OncePerRequestFilter {

    private final JwtService jwtService;
    private final UserRepository userRepository;

    public JwtAuthenticationFilter(
            JwtService jwtService,
            UserRepository userRepository) {

        this.jwtService = jwtService;
        this.userRepository = userRepository;
    }

    @Override
    protected void doFilterInternal(
            HttpServletRequest request,
            HttpServletResponse response,
            FilterChain filterChain)
            throws ServletException, IOException {

        // JWT processing will be implemented next.
    	// Step 1: Get Authorization header
    	String authHeader = request.getHeader("Authorization");

    	// Step 2: Check whether token exists
    	if (authHeader == null || !authHeader.startsWith("Bearer ")) {

    	    filterChain.doFilter(request, response);
    	    return;
    	}

    	// Step 3: Extract JWT token
    	String token = authHeader.substring(7);

    	
    	// Step 4: Validate JWT token
    	if (jwtService.isTokenValid(token)) {

    	    // Step 5: Extract email
    	    String email = jwtService.extractEmail(token);

    	    // Step 6: Check whether user is already authenticated
    	    if (SecurityContextHolder.getContext().getAuthentication() == null) {

    	        // Step 7: Find user in database
    	        User user = userRepository.findByEmail(email).orElse(null);

    	        if (user != null) {

    	            // Step 8: Assign user role
    	            List<SimpleGrantedAuthority> authorities = List.of(
    	                    new SimpleGrantedAuthority("ROLE_" + user.getRole().name())
    	            );

    	            // Step 9: Create authentication object
    	            UsernamePasswordAuthenticationToken authentication =
    	                    new UsernamePasswordAuthenticationToken(
    	                            user,
    	                            null,
    	                            authorities
    	                    );

    	            // Step 10: Set request details
    	            authentication.setDetails(
    	                    new WebAuthenticationDetailsSource().buildDetails(request)
    	            );

    	            // Step 11: Store authentication in Spring Security
    	            SecurityContextHolder.getContext().setAuthentication(authentication);
    	        }
    	    }
    	}

        filterChain.doFilter(request, response);
    }
}