package com.jobportal.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.jobportal.entity.Job;
import com.jobportal.entity.JobApplication;
import com.jobportal.entity.User;
import com.jobportal.service.UserService;
import com.jobportal.dto.AdminStatsResponse;
import com.jobportal.service.AdminStatsService;
import com.jobportal.service.JobApplicationService;
import com.jobportal.service.JobService;
import com.jobportal.dto.AdminApplicationResponse;


@RestController
@RequestMapping("/api/admin")
public class AdminController {

    private final UserService userService;
    private final AdminStatsService adminStatsService;
    private final JobService jobService;
    private final JobApplicationService jobApplicationService;

    public AdminController(
            UserService userService,
            AdminStatsService adminStatsService,
            JobService jobService,
            JobApplicationService jobApplicationService) {

        this.userService = userService;
        this.adminStatsService = adminStatsService;
        this.jobService = jobService;
        this.jobApplicationService = jobApplicationService;
    }

    @PostMapping("/create-employer")
    public ResponseEntity<User> createEmployer(@RequestBody User user) {

        User employer = userService.createEmployer(user);

        return new ResponseEntity<>(employer, HttpStatus.CREATED);
    }
    
    @GetMapping("/users")
    public ResponseEntity<List<User>> getAllUsers() {

        List<User> users = userService.getAllUsers();

        return ResponseEntity.ok(users);
    }
    
    @DeleteMapping("/users/{userId}")
    public ResponseEntity<String> deleteUser(
            @PathVariable Integer userId) {

        userService.deleteUser(userId);

        return ResponseEntity.ok("User deleted successfully");
    }
    
    @GetMapping("/users/role/{role}")
    public ResponseEntity<List<User>> getUsersByRole(
            @PathVariable String role) {

        List<User> users = userService.getUsersByRole(role);

        return ResponseEntity.ok(users);
    }
    
    @GetMapping("/dashboard/stats")
    public ResponseEntity<AdminStatsResponse> getDashboardStats() {

        AdminStatsResponse stats =
                adminStatsService.getDashboardStats();

        return ResponseEntity.ok(stats);
    }
    
    @DeleteMapping("/jobs/{jobId}")
    public ResponseEntity<String> deleteJob(
            @PathVariable Integer jobId) {

        jobService.deleteJob(jobId);

        return ResponseEntity.ok("Job deleted successfully");
    }
    
    @GetMapping("/jobs")
    public ResponseEntity<List<Job>> getAllJobs() {

        List<Job> jobs = jobService.getAllJobs();

        return ResponseEntity.ok(jobs);
    }
    
    @PutMapping("/jobs/{jobId}")
    public ResponseEntity<Job> updateJob(
            @PathVariable Integer jobId,
            @RequestBody Job updatedJob) {

        Job job = jobService.updateJob(jobId, updatedJob);

        return ResponseEntity.ok(job);
    }
    
    @GetMapping("/applications")
    public ResponseEntity<List<AdminApplicationResponse>> getAllApplications() {

        List<AdminApplicationResponse> applications =
                jobApplicationService.getAllApplicationsWithDetails();

        return ResponseEntity.ok(applications);
    }
    
    @DeleteMapping("/applications/{applicationId}")
    public ResponseEntity<String> deleteApplication(
            @PathVariable Integer applicationId) {

        jobApplicationService.deleteApplication(applicationId);

        return ResponseEntity.ok("Application deleted successfully");
    }
    
    @PutMapping("/applications/{applicationId}/status")
    public ResponseEntity<String> updateApplicationStatus(
            @PathVariable Integer applicationId,
            @RequestBody JobApplication application) {

        jobApplicationService.updateApplicationStatusByAdmin(
                applicationId,
                application.getStatus());

        return ResponseEntity.ok(
                "Application status updated successfully");
    }
}