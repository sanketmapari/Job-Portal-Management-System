
package com.jobportal.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import com.jobportal.dto.SavedJobResponse;
import com.jobportal.entity.Job;
import com.jobportal.entity.SavedJob;
import com.jobportal.entity.User;
import com.jobportal.service.SavedJobService;

@RestController
@RequestMapping("/api/saved-jobs")
public class SavedJobController {

    private final SavedJobService savedJobService;

    public SavedJobController(SavedJobService savedJobService) {
        this.savedJobService = savedJobService;
    }

    // Save Job
    @PostMapping("/{jobId}")
    public ResponseEntity<SavedJobResponse> saveJob(
            @PathVariable Integer jobId) {

        User user = getLoggedInUser();

        if (!"JOB_SEEKER".equals(user.getRole())) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }

        SavedJob savedJob = savedJobService.saveJob(jobId, user);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(convertToDTO(savedJob));
    }

    // Get My Saved Jobs
    @GetMapping("/my")
    public ResponseEntity<List<SavedJobResponse>> getMySavedJobs() {

        User user = getLoggedInUser();

        if (!"JOB_SEEKER".equals(user.getRole())) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }

        List<SavedJobResponse> response = savedJobService
                .getMySavedJobs(user.getId())
                .stream()
                .map(this::convertToDTO)
                .toList();

        return ResponseEntity.ok(response);
    }

    // Remove Saved Job
    @DeleteMapping("/{jobId}")
    public ResponseEntity<String> removeSavedJob(
            @PathVariable Integer jobId) {

        User user = getLoggedInUser();

        if (!"JOB_SEEKER".equals(user.getRole())) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }

        savedJobService.removeSavedJob(jobId, user.getId());

        return ResponseEntity.ok("Saved job removed successfully");
    }

    // Convert Entity to DTO
    private SavedJobResponse convertToDTO(SavedJob savedJob) {

        Job job = savedJob.getJob();

        SavedJobResponse response = new SavedJobResponse();

        response.setSavedJobId(savedJob.getId());
        response.setJobId(job.getId());
        response.setTitle(job.getTitle());
        response.setDescription(job.getDescription());
        response.setLocation(job.getLocation());
        response.setSalary(job.getSalary());
        response.setJobType(job.getJobType());
        response.setRequiredSkills(job.getRequiredSkills());
        response.setCreatedAt(job.getCreatedAt());

        // Get Company Name from Job Entity
        response.setCompanyName(
            job.getCompanyName() != null &&
            !job.getCompanyName().isBlank()
                ? job.getCompanyName()
                : "Not Available"
        );

        return response;
    }

    private User getLoggedInUser() {

        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        return (User) authentication.getPrincipal();
    }
}
