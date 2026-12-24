
package com.jobportal.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.jobportal.dto.EmployerStatsResponse;
import com.jobportal.entity.Job;
import com.jobportal.entity.JobApplication;
import com.jobportal.entity.User;
import com.jobportal.service.JobService;
import com.jobportal.service.JobApplicationService;
import com.jobportal.service.EmployerStatsService;

@RestController
@RequestMapping("/api/employer")
public class EmployerController {

    private final JobService jobService;
    private final JobApplicationService applicationService;
    private final EmployerStatsService statsService;

    public EmployerController(
            JobService jobService,
            JobApplicationService applicationService,
            EmployerStatsService statsService) {

        this.jobService = jobService;
        this.applicationService = applicationService;
        this.statsService = statsService;
    }

    // Employer Dashboard
    @GetMapping("/dashboard")
    public ResponseEntity<String> employerDashboard() {

        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        User user = (User) authentication.getPrincipal();

        return ResponseEntity.ok(
                "Welcome " + user.getName() +
                "! You are logged in as " + user.getRole());
    }

    // Employer Statistics
    @GetMapping("/stats")
    public ResponseEntity<EmployerStatsResponse> getEmployerStats() {

        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        User employer = (User) authentication.getPrincipal();

        EmployerStatsResponse stats =
                statsService.getEmployerStats(employer.getId());

        return ResponseEntity.ok(stats);
    }

    // Get Employer Posted Jobs
    @GetMapping("/my-jobs")
    public ResponseEntity<List<Job>> getMyPostedJobs() {

        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        User employer = (User) authentication.getPrincipal();

        List<Job> jobs = jobService.getMyPostedJobs(employer);

        return ResponseEntity.ok(jobs);
    }

    // Get Employer Applications
    @GetMapping("/applications")
    public ResponseEntity<List<JobApplication>> getEmployerApplications() {

        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        User employer = (User) authentication.getPrincipal();

        List<JobApplication> applications =
                applicationService.getEmployerApplications(employer.getId());

        return ResponseEntity.ok(applications);
    }

    // Update Application Status
    @PutMapping("/applications/{applicationId}/status")
    public ResponseEntity<JobApplication> updateApplicationStatus(
            @PathVariable Integer applicationId,
            @RequestParam String status) {

        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        User employer = (User) authentication.getPrincipal();

        JobApplication updatedApplication =
                applicationService.updateApplicationStatus(
                        applicationId,
                        employer.getId(),
                        status.toUpperCase());

        return ResponseEntity.ok(updatedApplication);
    }
}
