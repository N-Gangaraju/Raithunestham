package com.raithunestham.farmer.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.raithunestham.farmer.entity.BuyerProfile;

public interface BuyerProfileRepository extends JpaRepository<BuyerProfile, Long> {

    Optional<BuyerProfile> findByAuthUserId(Long authUserId);
}