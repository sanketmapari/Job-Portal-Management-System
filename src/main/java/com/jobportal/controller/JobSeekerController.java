package com.jobportal.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;

import com.jobportal.entity.User;

@RestController
@RequestMapping("/api/jobseeker")
public class JobSeekerController {

    @GetMapping("/dashboard")
    public ResponseEntity<String> jobSeekerDashboard() {

        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        User user = (User) authentication.getPrincipal();

        return ResponseEntity.ok(
                "Welcome " + user.getName() +
                "! You are logged in as " + user.getRole()
        );
    }
}