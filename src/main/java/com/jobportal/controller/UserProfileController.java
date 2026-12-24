
package com.jobportal.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import com.jobportal.dto.UserProfileResponse;
import com.jobportal.entity.User;
import com.jobportal.service.UserService;

import java.util.regex.Pattern;

@RestController
@RequestMapping("/api/profile")
public class UserProfileController {

    private final UserService userService;

    public UserProfileController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping("/me")
    public ResponseEntity<UserProfileResponse> getMyProfile(
            Authentication authentication) {

        User loggedInUser = (User) authentication.getPrincipal();

        User user = userService.getJobSeekerProfile(loggedInUser.getId());

        return ResponseEntity.ok(convertToResponse(user));
    }

    @PutMapping("/me")
    public ResponseEntity<?> updateMyProfile(
            Authentication authentication,
            @RequestBody User profileData) {

        // Name validation
        if (profileData.getName() == null ||
                profileData.getName().isBlank()) {

            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body("Name cannot be empty");
        }

        // Phone validation (optional, but if provided must be 10 digits)
        String phone = profileData.getPhone();

        if (phone != null && !phone.isBlank() &&
                !Pattern.matches("[0-9]{10}", phone)) {

            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body("Phone number must contain exactly 10 digits");
        }

        User loggedInUser = (User) authentication.getPrincipal();

        User updatedUser = userService.updateJobSeekerProfile(
                loggedInUser.getId(),
                profileData.getName(),
                phone,
                profileData.getSkills(),
                profileData.getEducation()
        );

        return ResponseEntity.ok(convertToResponse(updatedUser));
    }

    private UserProfileResponse convertToResponse(User user) {

        return new UserProfileResponse(
                user.getId(),
                user.getName(),
                user.getEmail(),
                user.getPhone(),
                user.getSkills(),
                user.getEducation()
        );
    }
}
