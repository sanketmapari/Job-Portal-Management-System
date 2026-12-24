
package com.jobportal.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.jobportal.dto.JobSeekerStatsResponse;
import com.jobportal.entity.User;
import com.jobportal.service.JobSeekerStatsService;

@RestController
@RequestMapping("/api/jobseeker")
public class JobSeekerStatsController {

    private final JobSeekerStatsService statsService;

    public JobSeekerStatsController(JobSeekerStatsService statsService) {
        this.statsService = statsService;
    }

    @GetMapping("/stats")
    public ResponseEntity<JobSeekerStatsResponse> getStats(
            Authentication authentication) {

        User user = (User) authentication.getPrincipal();

        return ResponseEntity.ok(
                statsService.getJobSeekerStats(user.getId()));
    }
}
