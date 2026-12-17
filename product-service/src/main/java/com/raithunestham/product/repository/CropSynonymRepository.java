package com.raithunestham.product.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.raithunestham.product.entity.CropSynonym;

public interface CropSynonymRepository extends JpaRepository<CropSynonym, Long> {

    Optional<CropSynonym> findBySynonymIgnoreCase(String synonym);
}