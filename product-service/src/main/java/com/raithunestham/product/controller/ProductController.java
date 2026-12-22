package com.raithunestham.product.controller;

import java.math.BigDecimal;
import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.raithunestham.product.dto.request.CreateProductRequest;
import com.raithunestham.product.dto.response.ProductResponse;
import com.raithunestham.product.entity.Product;
import com.raithunestham.product.service.ProductService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/products")
public class ProductController {

    private final ProductService productService;

    public ProductController(ProductService productService) {
        this.productService = productService;
    }

    // Create a crop listing
    @PostMapping
    public ResponseEntity<ProductResponse> createProduct(
            @RequestHeader("X-User-Id") Long farmerAuthUserId,
            @Valid @RequestBody CreateProductRequest request) {

        ProductResponse response =
                productService.createProduct(farmerAuthUserId, request);

        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    // Get products belonging to a farmer
    @GetMapping("/my-products")
    public ResponseEntity<List<ProductResponse>> getMyProducts(
            @RequestHeader("X-User-Id") Long farmerAuthUserId) {

        return ResponseEntity.ok(
                productService.getFarmerProducts(farmerAuthUserId));
    }

    // Browse all active products
    @GetMapping
    public ResponseEntity<List<ProductResponse>> getAllProducts() {

        return ResponseEntity.ok(
                productService.getAllActiveProducts());
    }
    @PutMapping("/{productId}")
    public ResponseEntity<ProductResponse> updateProduct(
            @PathVariable Long productId,
            @RequestHeader("X-User-Id") Long farmerAuthUserId,
            @Valid @RequestBody CreateProductRequest request) {

        return ResponseEntity.ok(
                productService.updateProduct(
                        productId, farmerAuthUserId, request));
    }
    @DeleteMapping("/{productId}")
    public ResponseEntity<Void> deleteProduct(
            @PathVariable Long productId,
            @RequestHeader("X-User-Id") Long farmerAuthUserId) {

        productService.deleteProduct(productId, farmerAuthUserId);

        return ResponseEntity.noContent().build();
    }
    @GetMapping("/search")
    public ResponseEntity<List<ProductResponse>> searchProducts(
            @RequestParam String cropName) {

        return ResponseEntity.ok(
                productService.searchProducts(cropName));
    }
    @GetMapping("/filter/price")
    public ResponseEntity<List<ProductResponse>> filterProductsByPrice(
            @RequestParam BigDecimal minPrice,
            @RequestParam BigDecimal maxPrice) {

        return ResponseEntity.ok(
                productService.filterProductsByPrice(minPrice, maxPrice));
    }
    @GetMapping("/filter/state")
    public ResponseEntity<List<ProductResponse>> filterByState(
            @RequestParam Long stateId) {
        return ResponseEntity.ok(productService.filterByState(stateId));
    }

    @GetMapping("/filter/district")
    public ResponseEntity<List<ProductResponse>> filterByDistrict(
            @RequestParam Long districtId) {
        return ResponseEntity.ok(productService.filterByDistrict(districtId));
    }

    @GetMapping("/filter/mandal")
    public ResponseEntity<List<ProductResponse>> filterByMandal(
            @RequestParam Long mandalId) {
        return ResponseEntity.ok(productService.filterByMandal(mandalId));
    }

    @GetMapping("/filter/village")
    public ResponseEntity<List<ProductResponse>> filterByVillage(
            @RequestParam Long villageId) {
        return ResponseEntity.ok(productService.filterByVillage(villageId));
    }
    @GetMapping("/{productId}")
    public ResponseEntity<ProductResponse> getProductById(
            @PathVariable Long productId) {

        return ResponseEntity.ok(productService.getProductById(productId));
    }
    @PutMapping("/{productId}/reduce-stock")
    public ResponseEntity<String> reduceStock(
            @PathVariable Long productId,
            @RequestParam BigDecimal quantity) {

        boolean reduced = productService.reduceStock(productId, quantity);

        if (!reduced) {
            return ResponseEntity.badRequest()
                    .body("Insufficient stock or product unavailable");
        }

        return ResponseEntity.ok("Stock reduced successfully");
    }
    
    @PutMapping("/{productId}/restore-stock")
    public ResponseEntity<String> restoreStock(
            @PathVariable Long productId,
            @RequestParam BigDecimal quantity) {

        boolean restored = productService.restoreStock(productId, quantity);

        if (!restored) {
            return ResponseEntity.badRequest()
                    .body("Unable to restore stock");
        }

        return ResponseEntity.ok("Stock restored successfully");
    }
    
    @GetMapping("/admin/all")
    public List<Product> getAllProductsForAdmin() {
        return productService.getAllProductsForAdmin();
    }
    
    @PutMapping("/admin/{productId}/deactivate")
    public Product deactivateProduct(@PathVariable Long productId) {
        return productService.deactivateProduct(productId);
    }
}