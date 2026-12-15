package com.raithunestham.farmer.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.raithunestham.farmer.entity.FarmerProfile;

public interface FarmerProfileRepository  extends JpaRepository<FarmerProfile,Long>
{
	Optional<FarmerProfile> findByAuthUserId(Long authUserId);

	boolean existsByAuthUserId(Long authUserId);
}
