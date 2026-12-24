package com.jobportal.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.jobportal.entity.User;
import java.util.List;


public interface UserRepository extends JpaRepository<User, Integer>{

	boolean existsByEmail(String email);
	
	Optional<User> findByEmail(String email);
	
	List<User> findByRole(String role);
	
	long countByRole(String role);

}
