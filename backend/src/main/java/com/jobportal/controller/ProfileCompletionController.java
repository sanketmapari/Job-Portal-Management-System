
package com.jobportal.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.jobportal.dto.ProfileCompletionResponse;
import com.jobportal.entity.User;
import com.jobportal.service.ProfileCompletionService;

@RestController
@RequestMapping("/api/jobseeker")
public class ProfileCompletionController {

    private final ProfileCompletionService completionService;

    public ProfileCompletionController(
            ProfileCompletionService completionService) {
        this.completionService = completionService;
    }

    @GetMapping("/profile-completion")
    public ResponseEntity<ProfileCompletionResponse> getProfileCompletion(
            Authentication authentication) {

        User user = (User) authentication.getPrincipal();

        return ResponseEntity.ok(
                completionService.calculateCompletion(user));
    }
}
