package com.raithunestham.order.client;

import java.math.BigDecimal;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestParam;

import com.raithunestham.order.dto.response.ProductDetailsResponse;

@FeignClient(name="product-service")
public interface ProductClient {

    @GetMapping("/api/products/{productId}")
    ProductDetailsResponse getProductById(@PathVariable("productId") Long productId);
    
    @PutMapping("/api/products/{productId}/reduce-stock")
    String reduceStock(
            @PathVariable("productId") Long productId,
            @RequestParam("quantity") BigDecimal quantity);
    
    @PutMapping("/api/products/{productId}/restore-stock")
    String restoreStock(
            @PathVariable("productId") Long productId,
            @RequestParam("quantity") BigDecimal quantity
    );
}
