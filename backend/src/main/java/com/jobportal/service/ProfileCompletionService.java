
package com.jobportal.service;

import org.springframework.stereotype.Service;

import com.jobportal.dto.ProfileCompletionResponse;
import com.jobportal.entity.User;

@Service
public class ProfileCompletionService {

    public ProfileCompletionResponse calculateCompletion(User user) {

        int totalFields = 5;
        int completedFields = 0;

        if (user.getName() != null && !user.getName().isBlank()) {
            completedFields++;
        }

        if (user.getEmail() != null && !user.getEmail().isBlank()) {
            completedFields++;
        }

        if (user.getPhone() != null && !user.getPhone().isBlank()) {
            completedFields++;
        }

        if (user.getSkills() != null && !user.getSkills().isBlank()) {
            completedFields++;
        }

        if (user.getEducation() != null && !user.getEducation().isBlank()) {
            completedFields++;
        }

        int percentage = (completedFields * 100) / totalFields;

        return new ProfileCompletionResponse(
                percentage,
                completedFields,
                totalFields
        );
    }
}
