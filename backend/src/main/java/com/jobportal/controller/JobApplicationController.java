
package com.jobportal.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import com.jobportal.dto.AdminApplicationResponse;
import com.jobportal.dto.AppliedJobResponse;
import com.jobportal.entity.ApplicationStatusHistory;
import com.jobportal.entity.JobApplication;
import com.jobportal.entity.User;
import com.jobportal.service.JobApplicationService;

@RestController
@RequestMapping("/api/applications")
public class JobApplicationController {

    private final JobApplicationService applicationService;

    public JobApplicationController(JobApplicationService applicationService) {
        this.applicationService = applicationService;
    }

    @PostMapping("/apply/{jobId}")
    public ResponseEntity<JobApplication> applyForJob(
            @PathVariable Integer jobId) {

        User user = getLoggedInUser();

        JobApplication application = new JobApplication();
        application.setJobId(jobId);
        application.setJobSeekerId(user.getId());

        JobApplication savedApplication =
                applicationService.applyForJob(application);

        return new ResponseEntity<>(savedApplication, HttpStatus.CREATED);
    }

    @GetMapping("/my")
    public ResponseEntity<List<AppliedJobResponse>> getMyApplications() {

        User user = getLoggedInUser();

        List<AppliedJobResponse> applications =
                applicationService.getMyApplicationsWithDetails(user.getId());

        return ResponseEntity.ok(applications);
    }
    

@DeleteMapping("/my/{applicationId}")
public ResponseEntity<String> deleteMyApplication(
        @PathVariable Integer applicationId) {

    User user = getLoggedInUser();

    applicationService.deleteMyApplication(
            applicationId, user.getId());

    return ResponseEntity.ok(
            "Job application deleted successfully");
}


    // Employer - View Applications with Applicant Details
    @GetMapping("/employer/my")
    public ResponseEntity<List<AdminApplicationResponse>> getEmployerApplications() {

        User employer = getLoggedInUser();

        if (!"EMPLOYER".equals(employer.getRole())) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }

        List<AdminApplicationResponse> applications =
                applicationService.getEmployerApplicationsWithDetails(
                        employer.getId());

        return ResponseEntity.ok(applications);
    }

    // Employer - Update Application Status
    @PutMapping("/employer/{applicationId}/status")
    public ResponseEntity<JobApplication> updateApplicationStatus(
            @PathVariable Integer applicationId,
            @RequestBody StatusRequest request) {

        User employer = getLoggedInUser();

        if (!"EMPLOYER".equals(employer.getRole())) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }

        JobApplication updatedApplication =
                applicationService.updateApplicationStatus(
                        applicationId,
                        employer.getId(),
                        request.getStatus());

        return ResponseEntity.ok(updatedApplication);
    }

    @GetMapping("/{applicationId}/history")
    public ResponseEntity<List<ApplicationStatusHistory>> getApplicationHistory(
            @PathVariable Integer applicationId) {

        User user = getLoggedInUser();

        List<ApplicationStatusHistory> history =
                applicationService.getApplicationHistory(
                        applicationId, user.getId());

        return ResponseEntity.ok(history);
    }

    private User getLoggedInUser() {

        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        return (User) authentication.getPrincipal();
    }

    public static class StatusRequest {

        private String status;

        public String getStatus() {
            return status;
        }

        public void setStatus(String status) {
            this.status = status;
        }
    }
}
