package com.jobportal.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.jobportal.dto.AppliedJobResponse;
import com.jobportal.dto.JobSeekerDashboardResponse;
import com.jobportal.dto.JobSeekerStatsResponse;
import com.jobportal.dto.ProfileCompletionResponse;
import com.jobportal.dto.RecommendedJobResponse;
import com.jobportal.entity.User;
import com.jobportal.service.JobApplicationService;
import com.jobportal.service.JobSeekerStatsService;
import com.jobportal.service.JobRecommendationService;
import com.jobportal.service.ProfileCompletionService;

@RestController
@RequestMapping("/api/jobseeker/combined-dashboard")
public class JobSeekerDashboardController {

    private final JobApplicationService applicationService;
    private final JobSeekerStatsService statsService;
    private final ProfileCompletionService profileCompletionService;
    private final JobRecommendationService recommendationService;

    public JobSeekerDashboardController(
            JobApplicationService applicationService,
            JobSeekerStatsService statsService,
            ProfileCompletionService profileCompletionService,
            JobRecommendationService recommendationService) {

        this.applicationService = applicationService;
        this.statsService = statsService;
        this.profileCompletionService = profileCompletionService;
        this.recommendationService = recommendationService;
    }

    @GetMapping
    public ResponseEntity<JobSeekerDashboardResponse> getDashboard(
            Authentication authentication) {

        User user = (User) authentication.getPrincipal();

        JobSeekerStatsResponse statistics =
                statsService.getJobSeekerStats(user.getId());

        List<AppliedJobResponse> recentApplications =
                applicationService.getRecentApplications(user.getId());

        ProfileCompletionResponse profileCompletion =
                profileCompletionService.calculateCompletion(user);

        List<RecommendedJobResponse> recommendedJobs =
                recommendationService.getRecommendedJobs(user);

        JobSeekerDashboardResponse response =
                new JobSeekerDashboardResponse(
                        statistics,
                        recentApplications,
                        profileCompletion,
                        recommendedJobs);

        return ResponseEntity.ok(response);
    }
}