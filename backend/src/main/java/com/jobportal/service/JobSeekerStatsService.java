
package com.jobportal.service;

import org.springframework.stereotype.Service;

import com.jobportal.dto.JobSeekerStatsResponse;
import com.jobportal.repository.JobApplicationRepository;

@Service
public class JobSeekerStatsService {

    private final JobApplicationRepository jobApplicationRepository;

    public JobSeekerStatsService(
            JobApplicationRepository jobApplicationRepository) {
        this.jobApplicationRepository = jobApplicationRepository;
    }

    public JobSeekerStatsResponse getJobSeekerStats(Integer jobSeekerId) {

        long total = jobApplicationRepository.countByJobSeekerId(jobSeekerId);

        long pending = jobApplicationRepository
                .countByJobSeekerIdAndStatus(jobSeekerId, "PENDING");

        long accepted = jobApplicationRepository
                .countByJobSeekerIdAndStatus(jobSeekerId, "ACCEPTED");

        long rejected = jobApplicationRepository
                .countByJobSeekerIdAndStatus(jobSeekerId, "REJECTED");

        long underReview = jobApplicationRepository
                .countByJobSeekerIdAndStatus(jobSeekerId, "UNDER_REVIEW");

        return new JobSeekerStatsResponse(
                total, pending, accepted, rejected, underReview);
    }
}
