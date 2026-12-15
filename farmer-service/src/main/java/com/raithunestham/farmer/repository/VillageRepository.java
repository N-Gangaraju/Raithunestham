package com.raithunestham.farmer.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.raithunestham.farmer.entity.Village;

public interface VillageRepository extends JpaRepository<Village,Long>
{
	Optional<Village> findByLgdCode(Integer lgdCode);
	List<Village> findByMandal_Id(Long mandalId);
}
