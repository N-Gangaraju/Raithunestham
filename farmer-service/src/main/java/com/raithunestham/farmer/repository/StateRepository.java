package com.raithunestham.farmer.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.raithunestham.farmer.entity.State;

public interface StateRepository extends JpaRepository<State,Long> {

	  Optional<State> findByLgdCode(Integer lgdCode);

	    Optional<State> findByStateNameIgnoreCase(String stateName);
}
