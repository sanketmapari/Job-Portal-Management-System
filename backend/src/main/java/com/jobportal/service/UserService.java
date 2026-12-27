
package com.jobportal.service;

import java.util.List;
import java.util.Optional;

import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import com.jobportal.entity.User;
import com.jobportal.entity.Job;

import com.jobportal.exception.EmailAlreadyExistsException;
import com.jobportal.exception.InvalidCredentialsException;

import com.jobportal.repository.NotificationRepository;
import com.jobportal.repository.UserRepository;
import com.jobportal.repository.JobApplicationRepository;
import com.jobportal.repository.JobRepository;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final NotificationRepository notificationRepository;
    private final PasswordEncoder passwordEncoder;
    private final JobApplicationRepository jobApplicationRepository;
    private final JobRepository jobRepository;

    public UserService(
            UserRepository userRepository,
            NotificationRepository notificationRepository,
            JobApplicationRepository jobApplicationRepository,
            JobRepository jobRepository,
            PasswordEncoder passwordEncoder) {

        this.userRepository = userRepository;
        this.notificationRepository = notificationRepository;
        this.jobApplicationRepository = jobApplicationRepository;
        this.jobRepository = jobRepository;
        this.passwordEncoder = passwordEncoder;
    }

    // Job Seeker Registration
    public User registerUser(User user) {

        if (userRepository.existsByEmail(user.getEmail())) {
            throw new EmailAlreadyExistsException(
                    "Email already registered");
        }

        user.setPassword(passwordEncoder.encode(user.getPassword()));
        user.setRole("JOB_SEEKER");

        return userRepository.save(user);
    }

    // Employer Self Registration
    public User registerEmployer(User user) {

        if (userRepository.existsByEmail(user.getEmail())) {
            throw new EmailAlreadyExistsException(
                    "Email already registered");
        }

        if (user.getName() == null || user.getName().isBlank()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Employer name cannot be empty");
        }

        if (user.getPassword() == null || user.getPassword().isBlank()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Password cannot be empty");
        }

        if (user.getEmail() == null || user.getEmail().isBlank()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Email cannot be empty");
        }

        user.setName(user.getName().trim());
        user.setPassword(passwordEncoder.encode(user.getPassword()));

        // Employer account becomes active immediately
        user.setRole("EMPLOYER");

        return userRepository.save(user);
    }

    // Admin Creation
    public User createAdmin(User user) {

        if (userRepository.existsByEmail(user.getEmail())) {
            throw new EmailAlreadyExistsException(
                    "Email already registered");
        }

        user.setPassword(passwordEncoder.encode(user.getPassword()));
        user.setRole("ADMIN");

        return userRepository.save(user);
    }

    // Admin Creates Employer
    public User createEmployer(User user) {

        if (userRepository.existsByEmail(user.getEmail())) {
            throw new EmailAlreadyExistsException(
                    "Email already registered");
        }

        user.setPassword(passwordEncoder.encode(user.getPassword()));
        user.setRole("EMPLOYER");

        return userRepository.save(user);
    }

    // Login
    public User loginUser(String email, String password) {

        Optional<User> optionalUser = userRepository.findByEmail(email);

        if (optionalUser.isEmpty()) {
            throw new InvalidCredentialsException(
                    "Invalid email or password");
        }

        User user = optionalUser.get();

        if (!passwordEncoder.matches(password, user.getPassword())) {
            throw new InvalidCredentialsException(
                    "Invalid email or password");
        }

        return user;
    }

    // Update Profile
    public User updateProfile(Integer userId, String name) {

        if (name == null || name.isBlank()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Name cannot be empty");
        }

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "User not found"));

        user.setName(name);

        return userRepository.save(user);
    }

    // Get Job Seeker Profile
    public User getJobSeekerProfile(Integer userId) {

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "User not found"));

        if (!"JOB_SEEKER".equals(user.getRole())) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "Only Job Seekers can access this profile");
        }

        return user;
    }

    // Update Job Seeker Profile
    public User updateJobSeekerProfile(
            Integer userId,
            String name,
            String phone,
            String skills,
            String education) {

        User user = getJobSeekerProfile(userId);

        if (name == null || name.isBlank()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Name cannot be empty");
        }

        user.setName(name.trim());
        user.setPhone(phone);
        user.setSkills(skills);
        user.setEducation(education);

        return userRepository.save(user);
    }

    // Change Password
    public void changePassword(
            Integer userId,
            String oldPassword,
            String newPassword) {

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "User not found"));

        if (!passwordEncoder.matches(oldPassword, user.getPassword())) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Old password is incorrect");
        }

        if (newPassword == null || newPassword.isBlank()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "New password cannot be empty");
        }

        user.setPassword(passwordEncoder.encode(newPassword));

        userRepository.save(user);
    }

    // Get All Users
    public List<User> getAllUsers() {

        return userRepository.findAll();
    }

    // Delete User
    @Transactional
    public void deleteUser(Integer userId) {

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "User not found"));

        if ("ADMIN".equals(user.getRole())) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "Cannot delete an Admin account");
        }

        // 1. If Job Seeker is deleted, delete their applications
        if ("JOB_SEEKER".equals(user.getRole())) {

            jobApplicationRepository.deleteByJobSeekerId(userId);
        }

        // 2. If Employer is deleted, delete their jobs and applications
        if ("EMPLOYER".equals(user.getRole())) {

            // Find all jobs posted by this employer
            List<Job> employerJobs =
                    jobRepository.findByEmployerId(userId);

            // Get all job IDs
            List<Integer> jobIds = employerJobs.stream()
                    .map(Job::getId)
                    .toList();

            // Delete applications related to employer's jobs
            if (!jobIds.isEmpty()) {

                jobApplicationRepository.deleteByJobIdIn(jobIds);
            }

            // Delete employer's jobs
            jobRepository.deleteAll(employerJobs);
        }

        // 3. Delete user's notifications
        notificationRepository.deleteByUser_Id(userId);

        // 4. Finally delete user
        userRepository.delete(user);
    }

    // Get Users By Role
    public List<User> getUsersByRole(String role) {

        return userRepository.findByRole(role);
    }
}
