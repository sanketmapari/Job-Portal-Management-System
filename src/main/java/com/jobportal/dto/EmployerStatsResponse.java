package com.jobportal.dto;

public class EmployerStatsResponse {

    private long totalJobs;
    private long totalApplications;
    private long pendingApplications;
    private long acceptedApplications;

    public EmployerStatsResponse(
            long totalJobs,
            long totalApplications,
            long pendingApplications,
            long acceptedApplications) {

        this.totalJobs = totalJobs;
        this.totalApplications = totalApplications;
        this.pendingApplications = pendingApplications;
        this.acceptedApplications = acceptedApplications;
    }

    public long getTotalJobs() {
        return totalJobs;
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
}