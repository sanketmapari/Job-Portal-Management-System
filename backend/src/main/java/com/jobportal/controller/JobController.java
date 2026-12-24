
package com.jobportal.controller;

import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import com.jobportal.entity.Job;
import com.jobportal.entity.User;
import com.jobportal.service.JobService;

@RestController
@RequestMapping("/api/jobs")
public class JobController {

    private final JobService jobService;

    public JobController(JobService jobService) {
        this.jobService = jobService;
    }

    // Post Job
    @PostMapping("/post")
    public ResponseEntity<Job> postJob(@RequestBody Job job) {
        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        User employer = (User) authentication.getPrincipal();

        Job savedJob = jobService.postJob(job, employer);

        return new ResponseEntity<>(savedJob, HttpStatus.CREATED);
    }

    // Employer - View Own Posted Jobs
    @GetMapping("/my-posted")
    public ResponseEntity<List<Job>> getMyPostedJobs() {
        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        User employer = (User) authentication.getPrincipal();

        return ResponseEntity.ok(jobService.getMyPostedJobs(employer));
    }

    // Employer - Update Own Job
    @PutMapping("/{id}")
    public ResponseEntity<Job> updateJob(
            @PathVariable Integer id,
            @RequestBody Job job) {

        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        User employer = (User) authentication.getPrincipal();

        return ResponseEntity.ok(
                jobService.updateJob(id, job, employer)
        );
    }

    // Employer - Delete Own Job
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteJob(@PathVariable Integer id) {

        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        User employer = (User) authentication.getPrincipal();

        jobService.deleteJob(id, employer);

        return ResponseEntity.ok("Job deleted successfully");
    }

    // Get All Jobs
    @GetMapping("/all")
    public ResponseEntity<List<Job>> getAllJobs() {
        return ResponseEntity.ok(jobService.getAllJobs());
    }

    // Search Jobs with Filters
    @GetMapping("/search")
    public ResponseEntity<List<Job>> searchJobs(
            @RequestParam(required = false) String title,
            @RequestParam(required = false) String location,
            @RequestParam(required = false) String jobType,
            @RequestParam(required = false) Double minSalary,
            @RequestParam(required = false) Double maxSalary) {

        return ResponseEntity.ok(
                jobService.searchJobs(
                        title, location, jobType, minSalary, maxSalary));
    }

    // Pagination
    @GetMapping("/pagination")
    public ResponseEntity<Page<Job>> getAllJobsWithPagination(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {

        return ResponseEntity.ok(
                jobService.getAllJobsWithPagination(page, size));
    }

    // Latest Jobs
    @GetMapping("/latest")
    public ResponseEntity<List<Job>> getLatestJobs() {
        return ResponseEntity.ok(jobService.getLatestJobs());
    }

    // Oldest Jobs
    @GetMapping("/oldest")
    public ResponseEntity<List<Job>> getOldestJobs() {
        return ResponseEntity.ok(jobService.getOldestJobs());
    }

    // Sort Jobs by Salary
    @GetMapping("/sort/salary")
    public ResponseEntity<List<Job>> sortJobsBySalary(
            @RequestParam String direction) {

        return ResponseEntity.ok(
                jobService.sortJobsBySalary(direction));
    }

    // Filter Jobs by Job Type
    @GetMapping("/filter")
    public ResponseEntity<List<Job>> filterJobsByJobType(
            @RequestParam String jobType) {

        return ResponseEntity.ok(
                jobService.filterJobsByJobType(jobType));
    }

    // Get Job By ID
    @GetMapping("/{id}")
    public ResponseEntity<Job> getJobById(@PathVariable Integer id) {
        return ResponseEntity.ok(jobService.getJobById(id));
    }
}
