
package com.jobportal.service;

import java.util.Comparator;
import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.jobportal.entity.Job;
import com.jobportal.entity.User;
import com.jobportal.repository.JobRepository;
import com.jobportal.repository.UserRepository;

@Service
public class JobService {

    private final JobRepository jobRepository;
    private final UserRepository userRepository;
    private final NotificationService notificationService;

    public JobService(
            JobRepository jobRepository,
            UserRepository userRepository,
            NotificationService notificationService) {

        this.jobRepository = jobRepository;
        this.userRepository = userRepository;
        this.notificationService = notificationService;
    }

    // Post Job and Send Notifications
    public Job postJob(Job job, User employer) {

        if (job.getCompanyName() == null ||
                job.getCompanyName().isBlank()) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Company name is required");
        }

        job.setCompanyName(job.getCompanyName().trim());
        job.setEmployer(employer);

        Job savedJob = jobRepository.save(job);

        List<User> jobSeekers =
                userRepository.findByRole("JOB_SEEKER");

        for (User jobSeeker : jobSeekers) {

            String message = "New Job Posted: "
                    + savedJob.getTitle()
                    + " at "
                    + savedJob.getCompanyName()
                    + " in "
                    + savedJob.getLocation();

            notificationService.createNotification(
                    jobSeeker, message);
        }

        return savedJob;
    }

    // Get All Jobs
    public List<Job> getAllJobs() {
        return jobRepository.findAll();
    }

    // Get Job By ID
    public Job getJobById(Integer id) {

        return jobRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Job not found"));
    }

    // Employer Posted Jobs
    public List<Job> getMyPostedJobs(User employer) {
        return jobRepository.findByEmployerId(employer.getId());
    }

    // Employer - Update Own Job
    public Job updateJob(
            Integer jobId,
            Job updatedJob,
            User employer) {

        Job job = jobRepository.findByIdAndEmployerId(
                jobId, employer.getId()
        ).orElseThrow(() -> new ResponseStatusException(
                HttpStatus.NOT_FOUND,
                "Job not found or you are not authorized"));

        if (updatedJob.getCompanyName() == null ||
                updatedJob.getCompanyName().isBlank()) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Company name is required");
        }

        job.setTitle(updatedJob.getTitle());
        job.setCompanyName(updatedJob.getCompanyName().trim());
        job.setDescription(updatedJob.getDescription());
        job.setLocation(updatedJob.getLocation());
        job.setSalary(updatedJob.getSalary());
        job.setJobType(updatedJob.getJobType());
        job.setRequiredSkills(updatedJob.getRequiredSkills());

        return jobRepository.save(job);
    }

    // Employer - Delete Own Job
    public void deleteJob(Integer jobId, User employer) {

        Job job = jobRepository.findByIdAndEmployerId(
                jobId, employer.getId()
        ).orElseThrow(() -> new ResponseStatusException(
                HttpStatus.NOT_FOUND,
                "Job not found or you are not authorized"));

        jobRepository.delete(job);
    }

    // Admin - Update Any Job
    public Job updateJob(Integer jobId, Job updatedJob) {

        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Job not found"));

        if (updatedJob.getCompanyName() != null) {
            job.setCompanyName(updatedJob.getCompanyName().trim());
        }

        job.setTitle(updatedJob.getTitle());
        job.setDescription(updatedJob.getDescription());
        job.setLocation(updatedJob.getLocation());
        job.setSalary(updatedJob.getSalary());
        job.setJobType(updatedJob.getJobType());
        job.setRequiredSkills(updatedJob.getRequiredSkills());

        return jobRepository.save(job);
    }

    // Admin - Delete Any Job
    public void deleteJob(Integer jobId) {

        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Job not found"));

        jobRepository.delete(job);
    }

    // Search Jobs with Salary Filter
    public List<Job> searchJobs(
            String title,
            String location,
            String jobType,
            Double minSalary,
            Double maxSalary) {

        return jobRepository.findAll().stream()

                .filter(job -> title == null || title.isBlank()
                        || (job.getTitle() != null
                        && job.getTitle().toLowerCase()
                        .contains(title.trim().toLowerCase())))

                .filter(job -> location == null || location.isBlank()
                        || (job.getLocation() != null
                        && job.getLocation().toLowerCase()
                        .contains(location.trim().toLowerCase())))

                .filter(job -> jobType == null || jobType.isBlank()
                        || (job.getJobType() != null
                        && job.getJobType().toLowerCase()
                        .contains(jobType.trim().toLowerCase())))

                .filter(job -> {

                    if (minSalary == null && maxSalary == null) {
                        return true;
                    }

                    if (job.getSalary() == null) {
                        return false;
                    }

                    try {
                        String[] parts = job.getSalary()
                                .replace("LPA", "")
                                .trim()
                                .split("-");

                        double jobMin =
                                Double.parseDouble(parts[0].trim());

                        double jobMax =
                                Double.parseDouble(parts[1].trim());

                        double filterMin =
                                minSalary == null ? 0 : minSalary;

                        double filterMax =
                                maxSalary == null
                                        ? Double.MAX_VALUE : maxSalary;

                        return jobMax >= filterMin
                                && jobMin <= filterMax;

                    } catch (Exception e) {
                        return false;
                    }
                })
                .toList();
    }

    // Pagination
    public Page<Job> getAllJobsWithPagination(
            int page, int size) {

        if (page < 0 || size < 1 || size > 100) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Invalid page or size. Size must be between 1 and 100");
        }

        PageRequest pageRequest = PageRequest.of(page, size);

        return jobRepository.findAll(pageRequest);
    }

    // Latest Jobs
    public List<Job> getLatestJobs() {

        Sort sort = Sort.by(
                Sort.Direction.DESC, "createdAt");

        return jobRepository.findAll(sort);
    }

    // Oldest Jobs
    public List<Job> getOldestJobs() {

        Sort sort = Sort.by(
                Sort.Direction.ASC, "createdAt");

        return jobRepository.findAll(sort);
    }

    // Filter Jobs by Job Type
    public List<Job> filterJobsByJobType(String jobType) {

        if (jobType == null || jobType.isBlank()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Job type is required");
        }

        return jobRepository.findByJobTypeContainingIgnoreCase(
                jobType.trim());
    }

    // Salary Sorting Helper
    private double getSalaryValue(Job job) {

        if (job.getSalary() == null) {
            return 0;
        }

        try {
            String salary = job.getSalary()
                    .replace("LPA", "")
                    .trim();

            String[] parts = salary.split("-");

            return Double.parseDouble(parts[0].trim());

        } catch (Exception e) {
            return 0;
        }
    }

    // Sort Jobs by Salary
    public List<Job> sortJobsBySalary(String direction) {

        if (direction == null || direction.isBlank()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Sort direction is required");
        }

        List<Job> jobs = jobRepository.findAll();

        if (direction.equalsIgnoreCase("asc")) {

            jobs.sort(Comparator.comparingDouble(
                    this::getSalaryValue));

        } else if (direction.equalsIgnoreCase("desc")) {

            jobs.sort(Comparator.comparingDouble(
                    this::getSalaryValue).reversed());

        } else {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Direction must be asc or desc");
        }

        return jobs;
    }
}
