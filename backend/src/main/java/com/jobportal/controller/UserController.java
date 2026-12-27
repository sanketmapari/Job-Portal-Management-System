
package com.jobportal.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import com.jobportal.dto.ChangePasswordRequest;
import com.jobportal.dto.LoginRequest;
import com.jobportal.dto.LoginResponse;
import com.jobportal.entity.User;
import com.jobportal.security.JwtService;
import com.jobportal.service.UserService;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserService userService;
    private final JwtService jwtService;

    public UserController(UserService userService, JwtService jwtService) {
        this.userService = userService;
        this.jwtService = jwtService;
    }

    // Job Seeker Registration
    @PostMapping("/register")
    public ResponseEntity<User> registerUser(@RequestBody User user) {

        User savedUser = userService.registerUser(user);

        return new ResponseEntity<>(savedUser, HttpStatus.CREATED);
    }

    // Employer Self Registration
    @PostMapping("/register-employer")
    public ResponseEntity<User> registerEmployer(@RequestBody User user) {

        User savedEmployer = userService.registerEmployer(user);

        return new ResponseEntity<>(savedEmployer, HttpStatus.CREATED);
    }

    // Login
    @PostMapping("/login")
    public ResponseEntity<LoginResponse> loginUser(
            @RequestBody LoginRequest loginRequest) {

        User user = userService.loginUser(
                loginRequest.getEmail(),
                loginRequest.getPassword()
        );

        String token = jwtService.generateToken(user.getEmail());

        LoginResponse response = new LoginResponse(
                token,
                user.getEmail(),
                user.getRole()
        );

        return ResponseEntity.ok(response);
    }

    // Get logged-in Job Seeker Profile
    @GetMapping("/profile")
    public ResponseEntity<User> getProfile() {

        User loggedInUser = getLoggedInUser();

        User user = userService.getJobSeekerProfile(
                loggedInUser.getId()
        );

        return ResponseEntity.ok(user);
    }

    // Update Job Seeker Profile
    @PutMapping("/profile")
    public ResponseEntity<User> updateProfile(
            @RequestBody User request) {

        User loggedInUser = getLoggedInUser();

        User updatedUser = userService.updateJobSeekerProfile(
                loggedInUser.getId(),
                request.getName(),
                request.getPhone(),
                request.getSkills(),
                request.getEducation()
        );

        return ResponseEntity.ok(updatedUser);
    }

    // Change Password
    @PutMapping("/change-password")
    public ResponseEntity<String> changePassword(
            @RequestBody ChangePasswordRequest request) {

        User user = getLoggedInUser();

        userService.changePassword(
                user.getId(),
                request.getOldPassword(),
                request.getNewPassword()
        );

        return ResponseEntity.ok("Password changed successfully");
    }

    // Get logged-in user from JWT authentication
    private User getLoggedInUser() {

        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        return (User) authentication.getPrincipal();
    }
}
