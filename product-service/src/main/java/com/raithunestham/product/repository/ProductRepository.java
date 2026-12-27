package com.raithunestham.product.repository;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import com.raithunestham.product.entity.Product;

@Repository
public interface ProductRepository extends JpaRepository<Product,Long> {
	List<Product> findByFarmerAuthUserId(Long farmerAuthUserId);
	List<Product> findByFarmerAuthUserIdAndActiveTrue(Long farmerAuthUserId);

    List<Product> findByActiveTrue();
    
    Optional<Product> findByIdAndFarmerAuthUserId(Long id, Long farmerAuthUserId);
    
    List<Product> findByActiveTrueAndCropNameContainingIgnoreCase(String cropName);
    
    List<Product> findByActiveTrueAndPricePerUnitBetween(
            BigDecimal minPrice, BigDecimal maxPrice);
    
    List<Product> findByActiveTrueAndStateId(Long stateId);

    List<Product> findByActiveTrueAndDistrictId(Long districtId);

    List<Product> findByActiveTrueAndMandalId(Long mandalId);

    List<Product> findByActiveTrueAndVillageId(Long villageId);
    
    Optional<Product> findByIdAndActiveTrue(Long id);
    
    @Modifying
    @Transactional
    @Query("""
        UPDATE Product p
        SET p.quantityAvailable = p.quantityAvailable - :quantity
        WHERE p.id = :productId
        AND p.active = true
        AND p.quantityAvailable >= :quantity
        """)
    int reduceStock(@Param("productId") Long productId,
                    @Param("quantity") BigDecimal quantity);
    
    @Modifying
    @Transactional
    @Query("""
        UPDATE Product p
        SET p.quantityAvailable = p.quantityAvailable + :quantity
        WHERE p.id = :productId
        """)
    int restoreStock(
            @Param("productId") Long productId,
            @Param("quantity") BigDecimal quantity
    );
    
    
}
