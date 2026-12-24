package com.jobportal.dto;

import java.util.List;

public class JobSeekerDashboardResponse {

    private JobSeekerStatsResponse statistics;
    private List<AppliedJobResponse> recentApplications;
    private ProfileCompletionResponse profileCompletion;
    private List<RecommendedJobResponse> recommendedJobs;

    public JobSeekerDashboardResponse(
            JobSeekerStatsResponse statistics,
            List<AppliedJobResponse> recentApplications,
            ProfileCompletionResponse profileCompletion,
            List<RecommendedJobResponse> recommendedJobs) {

        this.statistics = statistics;
        this.recentApplications = recentApplications;
        this.profileCompletion = profileCompletion;
        this.recommendedJobs = recommendedJobs;
    }

    public JobSeekerStatsResponse getStatistics() {
        return statistics;
    }

    public List<AppliedJobResponse> getRecentApplications() {
        return recentApplications;
    }

    public ProfileCompletionResponse getProfileCompletion() {
        return profileCompletion;
    }

    public List<RecommendedJobResponse> getRecommendedJobs() {
        return recommendedJobs;
    }
}