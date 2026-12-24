package com.jobportal.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.jobportal.dto.EmployerStatsResponse;
import com.jobportal.entity.Job;
import com.jobportal.repository.JobRepository;
import com.jobportal.repository.JobApplicationRepository;

@Service
public class EmployerStatsService {

    private final JobRepository jobRepository;
    private final JobApplicationRepository applicationRepository;

    public EmployerStatsService(
            JobRepository jobRepository,
            JobApplicationRepository applicationRepository) {

        this.jobRepository = jobRepository;
        this.applicationRepository = applicationRepository;
    }

    public EmployerStatsResponse getEmployerStats(Integer employerId) {

        List<Job> jobs = jobRepository.findByEmployerId(employerId);

        List<Integer> jobIds = jobs.stream()
                .map(Job::getId)
                .toList();

        long totalJobs = jobs.size();

        long totalApplications = 0;
        long pendingApplications = 0;
        long acceptedApplications = 0;

        if (!jobIds.isEmpty()) {

            totalApplications =
                    applicationRepository.countByJobIdIn(jobIds);

            pendingApplications =
                    applicationRepository.countByJobIdInAndStatus(
                            jobIds, "PENDING");

            acceptedApplications =
                    applicationRepository.countByJobIdInAndStatus(
                            jobIds, "ACCEPTED");
        }

        return new EmployerStatsResponse(
                totalJobs,
                totalApplications,
                pendingApplications,
                acceptedApplications);
    }
}