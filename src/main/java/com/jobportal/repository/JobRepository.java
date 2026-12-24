
package com.jobportal.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.domain.Page;
import org.springframework.data.jpa.repository.JpaRepository;

import com.jobportal.entity.Job;

public interface JobRepository extends JpaRepository<Job, Integer> {

    List<Job> findByEmployerId(Integer employerId);

    Optional<Job> findByIdAndEmployerId(Integer id, Integer employerId);

    List<Job> findByTitleContainingIgnoreCase(String title);

    List<Job> findByLocationContainingIgnoreCase(String location);

    Page<Job> findAll(Pageable pageable);

    List<Job> findAll(Sort sort);

    List<Job> findByJobTypeContainingIgnoreCase(String jobType);

    // Job recommendations based on skills
    List<Job> findByRequiredSkillsContainingIgnoreCase(String skill);
    
    long countByEmployerId(Integer employerId);
}
