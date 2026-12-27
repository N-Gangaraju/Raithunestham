package com.raithunestham.api_gateway.security;

import org.springframework.cloud.gateway.filter.GatewayFilterChain;
import org.springframework.cloud.gateway.filter.GlobalFilter;
import org.springframework.core.Ordered;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Component;
import org.springframework.web.server.ServerWebExchange;

import io.jsonwebtoken.Claims;
import io.netty.handler.codec.http.HttpMethod;
import reactor.core.publisher.Mono;

@Component
public class JwtAuthenticationFilter implements GlobalFilter, Ordered {

    private final JwtService jwtService;

    public JwtAuthenticationFilter(JwtService jwtService) {
        this.jwtService = jwtService;
    }

    @Override
    public Mono<Void> filter(ServerWebExchange exchange,
                             GatewayFilterChain chain) {

        String path = exchange.getRequest().getURI().getPath();
        String method = exchange.getRequest().getMethod().name();

     
             // Public endpoints - No login required
                if (path.equals("/api/auth/register")
                        || path.equals("/api/auth/login")
                        || path.equals("/api/auth/bootstrap-admin")

                        // Anyone can browse and filter products
                        || (exchange.getRequest().getMethod()
                                == org.springframework.http.HttpMethod.GET
                            && (path.equals("/api/products")
                                || path.equals("/api/products/search")
                                || path.equals("/api/products/filter/price")
                                || path.equals("/api/products/filter/state")
                                || path.equals("/api/products/filter/district")
                                || path.equals("/api/products/filter/mandal")
                                || path.equals("/api/products/filter/village")
                                || path.matches("/api/products/\\d+")))

                        // Anyone can view Telangana location data
                        || (exchange.getRequest().getMethod()
                                == org.springframework.http.HttpMethod.GET
                            && (path.equals("/api/locations/states")
                                || path.matches("/api/locations/states/\\d+/districts")
                                || path.matches("/api/locations/districts/\\d+/mandals")
                                || path.matches("/api/locations/mandals/\\d+/villages")))

                        // Allow browser CORS preflight requests
                        || exchange.getRequest().getMethod()
                                == org.springframework.http.HttpMethod.OPTIONS) {

                    return chain.filter(exchange);
                }

        // Read JWT from Authorization header------------------------------------
        String authHeader = exchange.getRequest()
                .getHeaders()
                .getFirst(HttpHeaders.AUTHORIZATION);

        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            return unauthorized(exchange);
        }

        String token = authHeader.substring(7);

    try {
            Claims claims = jwtService.validateToken(token);

            Long userId = jwtService.extractUserId(claims);
            String email = jwtService.extractEmail(claims);
            String role = jwtService.extractRole(claims);
            
            System.out.println("DEBUG: path====================" + path
                    + ", method=================" + exchange.getRequest().getMethod()
                    + ", role===========" + role);

            if (userId == null || email == null || role == null) {
                return unauthorized(exchange);
            }

            if (!role.equals("FARMER")
                    && !role.equals("BUYER")
                    && !role.equals("ADMIN")) {
                return unauthorized(exchange);
            }
            
            
            // Farmer profile APIs are restricted to FARMER-----------------------------
            if (path.startsWith("/api/farmers/profile")
                    && !role.equals("FARMER")) {

                exchange.getResponse()
                        .setStatusCode(HttpStatus.FORBIDDEN);

                return exchange.getResponse().setComplete();
            }
            
            
            //Only FARMER can create products-------------------------------------------------
            if (path.equals("/api/products")
                    && exchange.getRequest().getMethod() == org.springframework.http.HttpMethod.POST
                    && !role.equals("FARMER")) {

                exchange.getResponse().setStatusCode(HttpStatus.FORBIDDEN);
                return exchange.getResponse().setComplete();
            }
            
         // Only FARMER can upload product images
            if (path.equals("/api/products/images")
                    && exchange.getRequest().getMethod() == org.springframework.http.HttpMethod.POST
                    && !role.equals("FARMER")) {

                exchange.getResponse().setStatusCode(HttpStatus.FORBIDDEN);
                return exchange.getResponse().setComplete();
            }
            // Only FARMER can view their own products-------------------------------------
            if (path.equals("/api/products/my-products") && !role.equals("FARMER")) {

                exchange.getResponse().setStatusCode(HttpStatus.FORBIDDEN);
                return exchange.getResponse().setComplete();
            }
            
    
            
            // Only FARMER can update products----------------------------------------------
            if (path.matches("/api/products/\\d+")
                    && exchange.getRequest().getMethod() == org.springframework.http.HttpMethod.PUT
                    && !role.equals("FARMER")) {

                exchange.getResponse().setStatusCode(HttpStatus.FORBIDDEN);
                return exchange.getResponse().setComplete();
            }
            
            
            // Only FARMER can delete products--------------------------------------------------
            if (path.matches("/api/products/\\d+")
                    && exchange.getRequest().getMethod() == org.springframework.http.HttpMethod.DELETE
                    && !role.equals("FARMER")) {

                exchange.getResponse().setStatusCode(HttpStatus.FORBIDDEN);
                return exchange.getResponse().setComplete();
            }
            
            // Only BUYER can place orders------------------------------------------
            if (path.equals("/api/orders")
                    && exchange.getRequest().getMethod() == org.springframework.http.HttpMethod.POST
                    && !role.equals("BUYER")) {

                exchange.getResponse().setStatusCode(HttpStatus.FORBIDDEN);
                return exchange.getResponse().setComplete();
            }
            
            // Only BUYER can view their own orders---------------------------------------
            if (path.equals("/api/orders/my-orders")
                    && !role.equals("BUYER")) {

                exchange.getResponse().setStatusCode(HttpStatus.FORBIDDEN);
                return exchange.getResponse().setComplete();
            }

            // Only FARMER can view orders received for their products---------------------------
            if (path.equals("/api/orders/farmer-orders")
                    && !role.equals("FARMER")) {

                exchange.getResponse().setStatusCode(HttpStatus.FORBIDDEN);
                return exchange.getResponse().setComplete();
            }
            
            // Only FARMER can update order status---------------------------------------------
            if (path.matches("/api/orders/\\d+/status")
                    && exchange.getRequest().getMethod()
                            == org.springframework.http.HttpMethod.PUT
                    && !role.equals("FARMER")) {

                exchange.getResponse().setStatusCode(HttpStatus.FORBIDDEN);
                return exchange.getResponse().setComplete();
            }
            
            // Only BUYER can cancel their orders--------------------------------------------
            if (path.matches("/api/orders/\\d+/cancel")
                    && exchange.getRequest().getMethod()
                            == org.springframework.http.HttpMethod.DELETE
                    && !role.equals("BUYER")) {

                exchange.getResponse().setStatusCode(HttpStatus.FORBIDDEN);
                return exchange.getResponse().setComplete();
            }
            
            // Only ADMIN can view all registered users----------------------------------------
            if (path.equals("/api/auth/admin/users")
                    && !role.equals("ADMIN")) {

                exchange.getResponse().setStatusCode(HttpStatus.FORBIDDEN);
                return exchange.getResponse().setComplete();
            }
            // Only ADMIN can view all products------------------------------------------------
            if (path.equals("/api/products/admin/all")
                    && !role.equals("ADMIN")) {

                exchange.getResponse().setStatusCode(HttpStatus.FORBIDDEN);
                return exchange.getResponse().setComplete();
            }
            
            // Only ADMIN can view all orders---------------------------------------------------
            
            if (path.equals("/api/orders/admin/all")
                    && !role.equals("ADMIN")) {

                exchange.getResponse().setStatusCode(HttpStatus.FORBIDDEN);

                return exchange.getResponse().setComplete();
            }
            // Only ADMIN can deactivate products--------------------------------------------------
            if (path.matches("/api/products/admin/\\d+/deactivate")
                    && !role.equals("ADMIN")) {

                exchange.getResponse().setStatusCode(HttpStatus.FORBIDDEN);

                return exchange.getResponse().setComplete();
            }
            // Only BUYER can start a conversation-----------------------------------------------------------
            if (path.equals("/api/chat/conversations")
                    && method.equals("POST")
                    && !role.equals("BUYER")) {

                exchange.getResponse().setStatusCode(HttpStatus.FORBIDDEN);
                return exchange.getResponse().setComplete();
            }

            // Only BUYER and FARMER can access chat
            if (path.startsWith("/api/chat/")
                    && !role.equals("BUYER")
                    && !role.equals("FARMER")) {

                exchange.getResponse().setStatusCode(HttpStatus.FORBIDDEN);
                return exchange.getResponse().setComplete();
            }
            // Remove untrusted client-supplied identity headers
            // Then add identity extracted from the verified JWT--------------------------------
            ServerWebExchange modifiedExchange = exchange.mutate()
                    .request(request -> request.headers(headers -> {

                        headers.remove("X-User-Id");
                        headers.remove("X-User-Role");
                        headers.remove("X-User-Email");

                        headers.set("X-User-Id", userId.toString());
                        headers.set("X-User-Role", role);
                        headers.set("X-User-Email", email);

                    }))
                    .build();

            return chain.filter(modifiedExchange);

        } 
    	catch (Exception e) 
    	{
            return unauthorized(exchange);
        }
    }

    private Mono<Void> unauthorized(ServerWebExchange exchange) {

        exchange.getResponse()
                .setStatusCode(HttpStatus.UNAUTHORIZED);

        return exchange.getResponse().setComplete();
    }

    @Override
    public int getOrder() {
        return -1;
    }
}