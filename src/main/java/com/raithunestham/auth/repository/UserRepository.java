package com.raithunestham.auth.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.raithunestham.auth.entity.User;

public interface UserRepository  extends JpaRepository<User,Long>
{
	Optional<User>findByEmail(String email);
	
	boolean existsByEmail(String email);
}
