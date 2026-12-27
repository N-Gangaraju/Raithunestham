package com.raithunestham.product.service;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.raithunestham.product.dto.request.CreateProductRequest;
import com.raithunestham.product.dto.response.ProductResponse;
import com.raithunestham.product.entity.CropSynonym;
import com.raithunestham.product.entity.Product;
import com.raithunestham.product.repository.CropSynonymRepository;
import com.raithunestham.product.repository.ProductRepository;

@Service
public class ProductService {

    private final ProductRepository productRepository;
    private final CropSynonymRepository cropSynonymRepository;

   

    public ProductService(ProductRepository productRepository, CropSynonymRepository cropSynonymRepository) {
	
		this.productRepository = productRepository;
		this.cropSynonymRepository = cropSynonymRepository;
	}

	// Create product
    public ProductResponse createProduct(Long farmerAuthUserId,
            CreateProductRequest request) {

        Product product = new Product();

        product.setFarmerAuthUserId(farmerAuthUserId);
        product.setCropName(request.getCropName());
        product.setDescription(request.getDescription());
        product.setPricePerUnit(request.getPricePerUnit());
        product.setQuantityAvailable(request.getQuantityAvailable());
        product.setUnit(request.getUnit());
        product.setImageUrl(request.getImageUrl());

        product.setStateId(request.getStateId());
        product.setDistrictId(request.getDistrictId());
        product.setMandalId(request.getMandalId());
        product.setVillageId(request.getVillageId());

        Product savedProduct = productRepository.save(product);

        return mapToResponse(savedProduct);
    }

    // Get farmer's active products
    public List<ProductResponse> getFarmerProducts(Long farmerAuthUserId) {

        return productRepository
                .findByFarmerAuthUserIdAndActiveTrue(farmerAuthUserId)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    // Get all active products
    public List<ProductResponse> getAllActiveProducts() {

        return productRepository.findByActiveTrue()
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    // Convert Entity to Response DTO
    private ProductResponse mapToResponse(Product product) {

        ProductResponse response = new ProductResponse();

        response.setId(product.getId());
        response.setFarmerAuthUserId(product.getFarmerAuthUserId());
        response.setCropName(product.getCropName());
        response.setDescription(product.getDescription());
        response.setPricePerUnit(product.getPricePerUnit());
        response.setQuantityAvailable(product.getQuantityAvailable());
        response.setUnit(product.getUnit());
        response.setImageUrl(product.getImageUrl());

        response.setStateId(product.getStateId());
        response.setDistrictId(product.getDistrictId());
        response.setMandalId(product.getMandalId());
        response.setVillageId(product.getVillageId());

        response.setActive(product.isActive());
        response.setCreatedAt(product.getCreatedAt());

        return response;
    }
    public ProductResponse updateProduct(
            Long productId,
            Long farmerAuthUserId,
            CreateProductRequest request) {

        Product product = productRepository
                .findByIdAndFarmerAuthUserId(productId, farmerAuthUserId)
                .orElseThrow(() -> new RuntimeException(
                        "Product not found or you are not authorized to update it"));

        product.setCropName(request.getCropName());
        product.setDescription(request.getDescription());
        product.setPricePerUnit(request.getPricePerUnit());
        product.setQuantityAvailable(request.getQuantityAvailable());
        product.setUnit(request.getUnit());
        product.setImageUrl(request.getImageUrl());

        product.setStateId(request.getStateId());
        product.setDistrictId(request.getDistrictId());
        product.setMandalId(request.getMandalId());
        product.setVillageId(request.getVillageId());

        Product updatedProduct = productRepository.save(product);

        return mapToResponse(updatedProduct);
    }
    public void deleteProduct(Long productId, Long farmerAuthUserId) {

        Product product = productRepository
                .findByIdAndFarmerAuthUserId(productId, farmerAuthUserId)
                .orElseThrow(() -> new RuntimeException(
                        "Product not found or you are not authorized to delete it"));

        product.setActive(false);

        productRepository.save(product);
    }
    public List<ProductResponse> searchProducts(String cropName) {

        String searchName = cropName.trim();

        Optional<CropSynonym> synonym =
                cropSynonymRepository.findBySynonymIgnoreCase(searchName);

        if (synonym.isPresent()) {
            searchName = synonym.get().getCanonicalCropName();
        }

        List<Product> products = productRepository
                .findByActiveTrueAndCropNameContainingIgnoreCase(searchName);

        return products.stream()
                .map(this::mapToResponse)
                .toList();
    }
    public List<ProductResponse> filterProductsByPrice(
            BigDecimal minPrice, BigDecimal maxPrice) {

        List<Product> products = productRepository
                .findByActiveTrueAndPricePerUnitBetween(minPrice, maxPrice);

        return products.stream()
                .map(this::mapToResponse)
                .toList();
    }
    public List<ProductResponse> filterByState(Long stateId) {
        return productRepository.findByActiveTrueAndStateId(stateId)
                .stream().map(this::mapToResponse).toList();
    }

    public List<ProductResponse> filterByDistrict(Long districtId) {
        return productRepository.findByActiveTrueAndDistrictId(districtId)
                .stream().map(this::mapToResponse).toList();
    }

    public List<ProductResponse> filterByMandal(Long mandalId) {
        return productRepository.findByActiveTrueAndMandalId(mandalId)
                .stream().map(this::mapToResponse).toList();
    }

    public List<ProductResponse> filterByVillage(Long villageId) {
        return productRepository.findByActiveTrueAndVillageId(villageId)
                .stream().map(this::mapToResponse).toList();
    }
    public ProductResponse getProductById(Long productId) {

        Product product = productRepository.findByIdAndActiveTrue(productId)
                .orElseThrow(() -> new RuntimeException("Product not found"));

        return mapToResponse(product);
    }
    public boolean reduceStock(Long productId, BigDecimal quantity) {

        int updatedRows = productRepository.reduceStock(productId, quantity);

        return updatedRows == 1;
    }
    public boolean restoreStock(Long productId, BigDecimal quantity) {
        int updatedRows = productRepository.restoreStock(productId, quantity);
        return updatedRows == 1;
    }
    public List<Product> getAllProductsForAdmin() {
        return productRepository.findAll();
    }
    public Product deactivateProduct(Long productId) {

        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("Product not found"));

        product.setActive(false);

        return productRepository.save(product);
    }
}