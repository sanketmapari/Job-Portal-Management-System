package com.jobportal.dto;

public class JobSeekerStatsResponse {

    private long totalApplications;
    private long pendingApplications;
    private long acceptedApplications;
    private long rejectedApplications;
    private long underReviewApplications;

    public JobSeekerStatsResponse(
            long totalApplications,
            long pendingApplications,
            long acceptedApplications,
            long rejectedApplications,
            long underReviewApplications) {

        this.totalApplications = totalApplications;
        this.pendingApplications = pendingApplications;
        this.acceptedApplications = acceptedApplications;
        this.rejectedApplications = rejectedApplications;
        this.underReviewApplications = underReviewApplications;
    }

    public long getTotalApplications() {
        return totalApplications;
    }

    public long getPendingApplications() {
        return pendingApplications;
    }

    public long getAcceptedApplications() {
        return acceptedApplications;
    }

    public long getRejectedApplications() {
        return rejectedApplications;
    }

    public long getUnderReviewApplications() {
        return underReviewApplications;
    }
}