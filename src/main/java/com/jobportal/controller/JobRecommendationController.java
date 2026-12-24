package com.jobportal.controller;

import java.util.List;

import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.jobportal.dto.RecommendedJobResponse;
import com.jobportal.entity.User;
import com.jobportal.service.JobRecommendationService;

@RestController
@RequestMapping("/api/jobseeker")
public class JobRecommendationController {

    private final JobRecommendationService recommendationService;

    public JobRecommendationController(
            JobRecommendationService recommendationService) {

        this.recommendationService = recommendationService;
    }

    @GetMapping("/recommendations")
    public List<RecommendedJobResponse> getRecommendedJobs(
            Authentication authentication) {

        User user = (User) authentication.getPrincipal();

        return recommendationService.getRecommendedJobs(user);
    }
}