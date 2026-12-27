
package com.jobportal.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.jobportal.entity.JobApplication;

public interface JobApplicationRepository extends JpaRepository<JobApplication, Integer> {

    // Job Seeker Applications
    List<JobApplication> findByJobSeekerId(Integer jobSeekerId);

    // Recent 5 Applications
    List<JobApplication> findTop5ByJobSeekerIdOrderByAppliedAtDesc(Integer jobSeekerId);

    // Job Applications
    List<JobApplication> findByJobId(Integer jobId);

    List<JobApplication> findByJobIdIn(List<Integer> jobIds);

    Optional<JobApplication> findByIdAndJobId(Integer id, Integer jobId);

    boolean existsByJobIdAndJobSeekerId(Integer jobId, Integer jobSeekerId);

    // Application Statistics
    long countByJobSeekerId(Integer jobSeekerId);

    long countByJobSeekerIdAndStatus(Integer jobSeekerId, String status);

    long countByJobIdIn(List<Integer> jobIds);

    long countByJobIdInAndStatus(List<Integer> jobIds, String status);

    // Delete all applications of a Job Seeker
    void deleteByJobSeekerId(Integer jobSeekerId);

    // Delete all applications belonging to selected Jobs
    void deleteByJobIdIn(List<Integer> jobIds);
}
