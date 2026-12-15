package com.raithunestham.auth.security;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.HttpStatusEntryPoint;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
@Configuration
@EnableMethodSecurity
public class SecurityConfig 
{
	
	private final JwtAuthenticationFilter jwtAuthenticationFilter;

	public SecurityConfig(JwtAuthenticationFilter jwtAuthenticationFilter) {
	    this.jwtAuthenticationFilter = jwtAuthenticationFilter;
	}
	
	 	@Bean
	    public SecurityFilterChain securityFilterChain(HttpSecurity http)
	            throws Exception 
	 	{

	        http
	        .exceptionHandling(exception -> exception
	        	    .authenticationEntryPoint(
	        	        new HttpStatusEntryPoint(HttpStatus.UNAUTHORIZED)
	        	    )
	        	    .accessDeniedHandler((request, response, ex) -> {
	        	        response.setStatus(HttpStatus.FORBIDDEN.value());
	        	        response.setContentType("text/plain");
	        	        response.getWriter().write("Access Denied");
	        	    })
	        	)
		    
	            .csrf(csrf -> csrf.disable())

	            .sessionManagement(session -> session
	                .sessionCreationPolicy(SessionCreationPolicy.STATELESS)
	            )

	            .authorizeHttpRequests(auth -> auth

	                .requestMatchers(
	                    HttpMethod.POST,
	                    "/api/auth/register",
	                    "/api/auth/login",
	                    "/api/auth/bootstrap-admin"
	                ).permitAll()
	                
	                .requestMatchers(
	                	    "/swagger-ui/**",
	                	    "/swagger-ui.html",
	                	    "/v3/api-docs/**"
	                	).permitAll()
	               
	                .anyRequest().authenticated()
	            )
		        .addFilterBefore(
		                jwtAuthenticationFilter,
		                UsernamePasswordAuthenticationFilter.class
		        );
	        return http.build();
	 	}
}
