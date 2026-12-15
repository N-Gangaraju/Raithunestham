package com.raithunestham.farmer.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.raithunestham.farmer.entity.District;

public interface DistrictRepository extends JpaRepository<District, Long> {

	Optional<District> findByLgdCode(Integer lgdCode);
	
	List<District> findByState_Id(Long stateId);
	  
}
