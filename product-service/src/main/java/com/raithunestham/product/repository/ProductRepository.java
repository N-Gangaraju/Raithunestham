package com.raithunestham.product.repository;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.raithunestham.product.entity.Product;

@Repository
public interface ProductRepository extends JpaRepository<Product,Long> {
	List<Product> findByFarmerAuthUserId(Long farmerAuthUserId);

    List<Product> findByActiveTrue();
    
    Optional<Product> findByIdAndFarmerAuthUserId(Long id, Long farmerAuthUserId);
    
    List<Product> findByActiveTrueAndCropNameContainingIgnoreCase(String cropName);
    
    List<Product> findByActiveTrueAndPricePerUnitBetween(
            BigDecimal minPrice, BigDecimal maxPrice);
    
    List<Product> findByActiveTrueAndStateId(Long stateId);

    List<Product> findByActiveTrueAndDistrictId(Long districtId);

    List<Product> findByActiveTrueAndMandalId(Long mandalId);

    List<Product> findByActiveTrueAndVillageId(Long villageId);
}
