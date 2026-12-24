package com.jobportal.service;

import org.springframework.stereotype.Service;

import com.jobportal.dto.AdminStatsResponse;
import com.jobportal.repository.UserRepository;
import com.jobportal.repository.JobRepository;
import com.jobportal.repository.JobApplicationRepository;

@Service
public class AdminStatsService {

    private final UserRepository userRepository;
    private final JobRepository jobRepository;
    private final JobApplicationRepository applicationRepository;

    public AdminStatsService(
            UserRepository userRepository,
            JobRepository jobRepository,
            JobApplicationRepository applicationRepository) {

        this.userRepository = userRepository;
        this.jobRepository = jobRepository;
        this.applicationRepository = applicationRepository;
    }

    public AdminStatsResponse getDashboardStats() {

        AdminStatsResponse stats = new AdminStatsResponse();

        stats.setTotalUsers(userRepository.count());

        stats.setTotalJobSeekers(
                userRepository.countByRole("JOB_SEEKER"));

        stats.setTotalEmployers(
                userRepository.countByRole("EMPLOYER"));

        stats.setTotalJobs(jobRepository.count());

        stats.setTotalApplications(applicationRepository.count());

        return stats;
    }
}