
package com.jobportal.service;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.jobportal.entity.Job;
import com.jobportal.entity.SavedJob;
import com.jobportal.entity.User;
import com.jobportal.repository.JobRepository;
import com.jobportal.repository.SavedJobRepository;

@Service
public class SavedJobService {

    private final SavedJobRepository savedJobRepository;
    private final JobRepository jobRepository;

    public SavedJobService(
            SavedJobRepository savedJobRepository,
            JobRepository jobRepository) {

        this.savedJobRepository = savedJobRepository;
        this.jobRepository = jobRepository;
    }

    // Save Job
    public SavedJob saveJob(Integer jobId, User jobSeeker) {

        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Job not found"));

        if (savedJobRepository.existsByJobSeekerIdAndJobId(
                jobSeeker.getId(), jobId)) {

            throw new ResponseStatusException(
                    HttpStatus.CONFLICT, "Job already saved");
        }

        SavedJob savedJob = new SavedJob();
        savedJob.setJobSeeker(jobSeeker);
        savedJob.setJob(job);

        return savedJobRepository.save(savedJob);
    }

    // Get My Saved Jobs
    public List<SavedJob> getMySavedJobs(Integer jobSeekerId) {

        return savedJobRepository.findByJobSeekerId(jobSeekerId);
    }

    // Remove Saved Job
    public void removeSavedJob(Integer jobId, Integer jobSeekerId) {

        SavedJob savedJob = savedJobRepository
                .findByJobSeekerIdAndJobId(jobSeekerId, jobId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Saved job not found"));

        savedJobRepository.delete(savedJob);
    }
}
