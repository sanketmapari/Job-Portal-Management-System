package com.jobportal.dto;

public class ProfileCompletionResponse {

    private int completionPercentage;
    private int completedFields;
    private int totalFields;

    public ProfileCompletionResponse(
            int completionPercentage,
            int completedFields,
            int totalFields) {

        this.completionPercentage = completionPercentage;
        this.completedFields = completedFields;
        this.totalFields = totalFields;
    }

    public int getCompletionPercentage() {
        return completionPercentage;
    }

    public int getCompletedFields() {
        return completedFields;
    }

    public int getTotalFields() {
        return totalFields;
    }
}