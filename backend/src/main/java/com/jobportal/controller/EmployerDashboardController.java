package com.jobportal.controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.jobportal.entity.Job;
import com.jobportal.entity.User;
import com.jobportal.repository.JobApplicationRepository;
import com.jobportal.repository.JobRepository;

@RestController
@RequestMapping("/api/employer")
public class EmployerDashboardController {

    private final JobRepository jobRepository;
    private final JobApplicationRepository applicationRepository;

    public EmployerDashboardController(
            JobRepository jobRepository,
            JobApplicationRepository applicationRepository) {
        this.jobRepository = jobRepository;
        this.applicationRepository = applicationRepository;
    }

    @GetMapping("/dashboard")
    public ResponseEntity<?> getDashboard(Authentication authentication) {

        User employer = (User) authentication.getPrincipal();

        List<Job> jobs = jobRepository.findByEmployerId(employer.getId());

        List<Integer> jobIds = jobs.stream()
                .map(Job::getId)
                .toList();

        long totalJobs = jobs.size();

        long totalApplications = 0;
        long pendingApplications = 0;
        long underReviewApplications = 0;
        long acceptedApplications = 0;
        long rejectedApplications = 0;

        if (!jobIds.isEmpty()) {
            totalApplications =
                    applicationRepository.countByJobIdIn(jobIds);

            pendingApplications =
                    applicationRepository.countByJobIdInAndStatus(
                            jobIds, "PENDING");

            underReviewApplications =
                    applicationRepository.countByJobIdInAndStatus(
                            jobIds, "UNDER_REVIEW");

            acceptedApplications =
                    applicationRepository.countByJobIdInAndStatus(
                            jobIds, "ACCEPTED");

            rejectedApplications =
                    applicationRepository.countByJobIdInAndStatus(
                            jobIds, "REJECTED");
        }

        Map<String, Object> response = new HashMap<>();

        response.put("totalJobs", totalJobs);
        response.put("totalApplications", totalApplications);
        response.put("pendingApplications", pendingApplications);
        response.put("underReviewApplications", underReviewApplications);
        response.put("acceptedApplications", acceptedApplications);
        response.put("rejectedApplications", rejectedApplications);

        return ResponseEntity.ok(response);
    }
}