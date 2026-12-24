package com.jobportal.dto;

public class RecommendedJobResponse {

    private Integer jobId;
    private String jobTitle;
    private String companyName;
    private String location;
    private String salary;
    private String jobType;
    private String requiredSkills;
    private String description;

    public RecommendedJobResponse(
            Integer jobId,
            String jobTitle,
            String companyName,
            String location,
            String salary,
            String jobType,
            String requiredSkills,
            String description) {

        this.jobId = jobId;
        this.jobTitle = jobTitle;
        this.companyName = companyName;
        this.location = location;
        this.salary = salary;
        this.jobType = jobType;
        this.requiredSkills = requiredSkills;
        this.description = description;
    }

    public Integer getJobId() {
        return jobId;
    }

    public String getJobTitle() {
        return jobTitle;
    }

    public String getCompanyName() {
        return companyName;
    }

    public String getLocation() {
        return location;
    }

    public String getSalary() {
        return salary;
    }

    public String getJobType() {
        return jobType;
    }

    public String getRequiredSkills() {
        return requiredSkills;
    }

    public String getDescription() {
        return description;
    }
}