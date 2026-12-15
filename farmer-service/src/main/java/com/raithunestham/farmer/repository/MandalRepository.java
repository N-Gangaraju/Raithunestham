package com.raithunestham.farmer.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.raithunestham.farmer.entity.Mandal;

public interface MandalRepository extends JpaRepository<Mandal,Long> 
{
	

    Optional<Mandal> findByLgdCode(Integer lgdCode);

	List<Mandal> findByDistrict_Id(Long districtId);
}
