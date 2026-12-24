package com.jobportal.service;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

import org.springframework.stereotype.Service;

import com.jobportal.dto.RecommendedJobResponse;
import com.jobportal.entity.Job;
import com.jobportal.entity.User;
import com.jobportal.repository.JobRepository;

@Service
public class JobRecommendationService {

    private final JobRepository jobRepository;

    public JobRecommendationService(JobRepository jobRepository) {
        this.jobRepository = jobRepository;
    }

    public List<RecommendedJobResponse> getRecommendedJobs(User user) {

        Map<Integer, Job> recommendedJobs = new LinkedHashMap<>();

        String skills = user.getSkills();

        if (skills == null || skills.isBlank()) {
            return List.of();
        }

        String[] skillList = skills.split(",");

        for (String skill : skillList) {

            skill = skill.trim();

            if (!skill.isEmpty()) {

                List<Job> matchingJobs =
                        jobRepository.findByRequiredSkillsContainingIgnoreCase(skill);

                for (Job job : matchingJobs) {
                    recommendedJobs.put(job.getId(), job);
                }
            }
        }

        return recommendedJobs.values().stream()
                .map(job -> new RecommendedJobResponse(
                        job.getId(),
                        job.getTitle(),
                        job.getEmployer() != null
                                ? job.getEmployer().getName() : "Not Available",
                        job.getLocation(),
                        job.getSalary(),
                        job.getJobType(),
                        job.getRequiredSkills(),
                        job.getDescription()
                ))
                .toList();
    }
}