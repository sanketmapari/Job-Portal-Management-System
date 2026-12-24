
package com.jobportal.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.jobportal.entity.SavedJob;

public interface SavedJobRepository extends JpaRepository<SavedJob, Integer> {

    List<SavedJob> findByJobSeekerId(Integer jobSeekerId);

    Optional<SavedJob> findByJobSeekerIdAndJobId(
            Integer jobSeekerId,
            Integer jobId
    );

    boolean existsByJobSeekerIdAndJobId(
            Integer jobSeekerId,
            Integer jobId
    );
}
