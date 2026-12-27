
package com.jobportal.service;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import com.jobportal.dto.AdminApplicationResponse;
import com.jobportal.dto.AppliedJobResponse;
import com.jobportal.entity.ApplicationStatusHistory;
import com.jobportal.entity.Job;
import com.jobportal.entity.JobApplication;
import com.jobportal.entity.User;
import com.jobportal.repository.JobApplicationRepository;
import com.jobportal.repository.JobRepository;
import com.jobportal.repository.UserRepository;

@Service
public class JobApplicationService {

    private final JobApplicationRepository applicationRepository;
    private final JobRepository jobRepository;
    private final ApplicationStatusHistoryService historyService;
    private final UserRepository userRepository;
    private final NotificationService notificationService;

    public JobApplicationService(
            JobApplicationRepository applicationRepository,
            JobRepository jobRepository,
            ApplicationStatusHistoryService historyService,
            UserRepository userRepository,
            NotificationService notificationService) {

        this.applicationRepository = applicationRepository;
        this.jobRepository = jobRepository;
        this.historyService = historyService;
        this.userRepository = userRepository;
        this.notificationService = notificationService;
    }

    // Apply for job
    public JobApplication applyForJob(JobApplication application) {

        jobRepository.findById(application.getJobId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Job not found"));

        boolean alreadyApplied = applicationRepository
                .existsByJobIdAndJobSeekerId(
                        application.getJobId(),
                        application.getJobSeekerId());

        if (alreadyApplied) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "You have already applied for this job");
        }

        application.setStatus("PENDING");

        JobApplication savedApplication =
                applicationRepository.save(application);

        historyService.saveStatusHistory(
                savedApplication.getId(), "PENDING");

        return savedApplication;
    }

    // Get job seeker's applications
    public List<JobApplication> getMyApplications(Integer jobSeekerId) {

        return applicationRepository.findByJobSeekerId(jobSeekerId);
    }

    // Get job seeker's applications with details
    public List<AppliedJobResponse> getMyApplicationsWithDetails(
            Integer jobSeekerId) {

        List<JobApplication> applications =
                applicationRepository.findByJobSeekerId(jobSeekerId);

        return applications.stream().map(application -> {

            Job job = jobRepository.findById(application.getJobId())
                    .orElseThrow(() -> new ResponseStatusException(
                            HttpStatus.NOT_FOUND, "Job not found"));

            return new AppliedJobResponse(
                    application.getId(),
                    job.getId(),
                    job.getTitle(),
                    job.getCompanyName(),
                    job.getLocation(),
                    application.getStatus(),
                    application.getAppliedAt()
            );

        }).collect(Collectors.toList());
    }

    // Get recent applications
    public List<AppliedJobResponse> getRecentApplications(
            Integer jobSeekerId) {

        List<JobApplication> applications =
                applicationRepository
                        .findTop5ByJobSeekerIdOrderByAppliedAtDesc(jobSeekerId);

        return applications.stream().map(application -> {

            Job job = jobRepository.findById(application.getJobId())
                    .orElseThrow(() -> new ResponseStatusException(
                            HttpStatus.NOT_FOUND, "Job not found"));

            return new AppliedJobResponse(
                    application.getId(),
                    job.getId(),
                    job.getTitle(),
                    job.getCompanyName(),
                    job.getLocation(),
                    application.getStatus(),
                    application.getAppliedAt()
            );

        }).collect(Collectors.toList());
    }

    // Get applications for a job
    public List<JobApplication> getJobApplications(Integer jobId) {

        return applicationRepository.findByJobId(jobId);
    }

    // Get employer applications
    public List<JobApplication> getEmployerApplications(
            Integer employerId) {

        List<Integer> jobIds = jobRepository.findByEmployerId(employerId)
                .stream()
                .map(Job::getId)
                .collect(Collectors.toList());

        return applicationRepository.findByJobIdIn(jobIds);
    }

    // Employer applications with applicant details
    public List<AdminApplicationResponse>
            getEmployerApplicationsWithDetails(Integer employerId) {

        List<JobApplication> applications =
                getEmployerApplications(employerId);

        return applications.stream()
                .map(this::mapApplicationDetails)
                .collect(Collectors.toList());
    }

    // Common method for Admin and Employer
    private AdminApplicationResponse mapApplicationDetails(
            JobApplication application) {

        Job job = jobRepository.findById(application.getJobId())
                .orElse(null);

        User jobSeeker = userRepository
                .findById(application.getJobSeekerId())
                .orElse(null);

        AdminApplicationResponse response =
                new AdminApplicationResponse();

        response.setApplicationId(application.getId());

        response.setJobId(application.getJobId());

        response.setJobTitle(
                job != null
                        ? job.getTitle()
                        : "Job Not Available");

        // Company Name from Job
        response.setCompanyName(
                job != null && job.getCompanyName() != null
                        ? job.getCompanyName()
                        : "Not Available");

        response.setJobSeekerId(application.getJobSeekerId());

        response.setJobSeekerName(
                jobSeeker != null
                        ? jobSeeker.getName()
                        : "User Not Available");

        response.setEmail(
                jobSeeker != null
                        ? jobSeeker.getEmail()
                        : null);

        response.setPhone(
                jobSeeker != null
                        ? jobSeeker.getPhone()
                        : null);

        response.setSkills(
                jobSeeker != null
                        ? jobSeeker.getSkills()
                        : null);

        response.setEducation(
                jobSeeker != null
                        ? jobSeeker.getEducation()
                        : null);

        response.setEmployerName(
                job != null && job.getEmployer() != null
                        ? job.getEmployer().getName()
                        : "Not Available");

        response.setStatus(application.getStatus());

        response.setAppliedAt(
                application.getAppliedAt() != null
                        ? application.getAppliedAt().toString()
                        : null);

        return response;
    }

    // Employer updates application status
    @Transactional
    public JobApplication updateApplicationStatus(
            Integer applicationId,
            Integer employerId,
            String status) {

        validateStatus(status);

        JobApplication application = applicationRepository
                .findById(applicationId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Application not found"));

        jobRepository.findByIdAndEmployerId(
                application.getJobId(), employerId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.FORBIDDEN,
                        "You cannot update this application"));

        String oldStatus = application.getStatus();

        application.setStatus(status);

        JobApplication updatedApplication =
                applicationRepository.save(application);

        historyService.saveStatusHistory(
                updatedApplication.getId(), status);

        if (!status.equals(oldStatus)) {
            createStatusNotification(updatedApplication, status);
        }

        return updatedApplication;
    }

    // Admin updates application status
    @Transactional
    public JobApplication updateApplicationStatusByAdmin(
            Integer applicationId, String status) {

        validateStatus(status);

        JobApplication application = applicationRepository
                .findById(applicationId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Application not found"));

        String oldStatus = application.getStatus();

        application.setStatus(status);

        JobApplication updatedApplication =
                applicationRepository.save(application);

        historyService.saveStatusHistory(
                updatedApplication.getId(), status);

        if (!status.equals(oldStatus)) {
            createStatusNotification(updatedApplication, status);
        }

        return updatedApplication;
    }

    // Create notification for Job Seeker
    private void createStatusNotification(
            JobApplication application, String status) {

        User jobSeeker = userRepository
                .findById(application.getJobSeekerId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Job Seeker not found"));

        Job job = jobRepository.findById(application.getJobId())
                .orElse(null);

        String jobTitle = job != null
                ? job.getTitle()
                : "your applied job";

        String message;

        switch (status) {

            case "UNDER_REVIEW":
                message = "Your application for "
                        + jobTitle
                        + " is now under review.";
                break;

            case "ACCEPTED":
                message = "Congratulations! Your application for "
                        + jobTitle
                        + " has been accepted.";
                break;

            case "REJECTED":
                message = "Your application for "
                        + jobTitle
                        + " has been rejected.";
                break;

            default:
                message = "Your application status for "
                        + jobTitle
                        + " has been updated to "
                        + status + ".";
        }

        notificationService.createNotification(jobSeeker, message);
    }

    // Validate application status
    private void validateStatus(String status) {

        if (status == null ||
                (!status.equals("UNDER_REVIEW") &&
                 !status.equals("ACCEPTED") &&
                 !status.equals("REJECTED"))) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Invalid application status");
        }
    }

    // Get application history
    public List<ApplicationStatusHistory> getApplicationHistory(
            Integer applicationId, Integer jobSeekerId) {

        JobApplication application = applicationRepository
                .findById(applicationId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Application not found"));

        if (!application.getJobSeekerId().equals(jobSeekerId)) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "You cannot view this application history");
        }

        return historyService.getStatusHistory(applicationId);
    }

    // Get all applications with details
    public List<AdminApplicationResponse>
            getAllApplicationsWithDetails() {

        List<JobApplication> applications =
                applicationRepository.findAll();

        return applications.stream()
                .map(this::mapApplicationDetails)
                .collect(Collectors.toList());
    }

    // Get all applications
    public List<JobApplication> getAllApplications() {

        return applicationRepository.findAll();
    }

    // Delete application by Admin
    @Transactional
    public void deleteApplication(Integer applicationId) {

        JobApplication application = applicationRepository
                .findById(applicationId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Application not found"));

        historyService.deleteHistory(applicationId);
        applicationRepository.delete(application);
    }

    // Delete own application
    @Transactional
    public void deleteMyApplication(
            Integer applicationId, Integer jobSeekerId) {

        JobApplication application = applicationRepository
                .findById(applicationId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Application not found"));

        if (!application.getJobSeekerId().equals(jobSeekerId)) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "You cannot delete another user's application");
        }

        historyService.deleteHistory(applicationId);
        applicationRepository.delete(application);
    }
}
