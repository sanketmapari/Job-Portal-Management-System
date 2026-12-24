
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

    public JobApplicationService(
            JobApplicationRepository applicationRepository,
            JobRepository jobRepository,
            ApplicationStatusHistoryService historyService,
            UserRepository userRepository) {

        this.applicationRepository = applicationRepository;
        this.jobRepository = jobRepository;
        this.historyService = historyService;
        this.userRepository = userRepository;
    }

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

        historyService.saveStatusHistory(savedApplication.getId(), "PENDING");

        return savedApplication;
    }

    public List<JobApplication> getMyApplications(Integer jobSeekerId) {
        return applicationRepository.findByJobSeekerId(jobSeekerId);
    }

    public List<AppliedJobResponse> getMyApplicationsWithDetails(Integer jobSeekerId) {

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
                    job.getEmployer() != null
                            ? job.getEmployer().getName()
                            : "Not Available",
                    job.getLocation(),
                    application.getStatus(),
                    application.getAppliedAt()
            );

        }).collect(Collectors.toList());
    }
    

public List<AppliedJobResponse> getRecentApplications(Integer jobSeekerId) {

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
                job.getEmployer() != null
                        ? job.getEmployer().getName()
                        : "Not Available",
                job.getLocation(),
                application.getStatus(),
                application.getAppliedAt()
        );

    }).collect(Collectors.toList());
}


    public List<JobApplication> getJobApplications(Integer jobId) {
        return applicationRepository.findByJobId(jobId);
    }

    public List<JobApplication> getEmployerApplications(Integer employerId) {

        List<Integer> jobIds = jobRepository.findByEmployerId(employerId)
                .stream()
                .map(Job::getId)
                .collect(Collectors.toList());

        return applicationRepository.findByJobIdIn(jobIds);
    }

    // Employer applications with applicant details
    public List<AdminApplicationResponse> getEmployerApplicationsWithDetails(
            Integer employerId) {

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

        User jobSeeker = userRepository.findById(application.getJobSeekerId())
                .orElse(null);

        AdminApplicationResponse response = new AdminApplicationResponse();

        response.setApplicationId(application.getId());
        response.setJobId(application.getJobId());

        response.setJobTitle(
                job != null ? job.getTitle() : "Job Not Available");

        response.setJobSeekerId(application.getJobSeekerId());

        response.setJobSeekerName(
                jobSeeker != null ? jobSeeker.getName() : "User Not Available");

        response.setEmail(
                jobSeeker != null ? jobSeeker.getEmail() : null);

        response.setPhone(
                jobSeeker != null ? jobSeeker.getPhone() : null);

        response.setSkills(
                jobSeeker != null ? jobSeeker.getSkills() : null);

        response.setEducation(
                jobSeeker != null ? jobSeeker.getEducation() : null);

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

        application.setStatus(status);

        JobApplication updatedApplication =
                applicationRepository.save(application);

        historyService.saveStatusHistory(
                updatedApplication.getId(), status);

        return updatedApplication;
    }

    @Transactional
    public JobApplication updateApplicationStatusByAdmin(
            Integer applicationId, String status) {

        validateStatus(status);

        JobApplication application = applicationRepository
                .findById(applicationId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Application not found"));

        application.setStatus(status);

        JobApplication updatedApplication =
                applicationRepository.save(application);

        historyService.saveStatusHistory(
                updatedApplication.getId(), status);

        return updatedApplication;
    }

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

    public List<AdminApplicationResponse> getAllApplicationsWithDetails() {

        List<JobApplication> applications = applicationRepository.findAll();

        return applications.stream()
                .map(this::mapApplicationDetails)
                .collect(Collectors.toList());
    }

    public List<JobApplication> getAllApplications() {
        return applicationRepository.findAll();
    }

    @Transactional
    public void deleteApplication(Integer applicationId) {

        JobApplication application = applicationRepository.findById(applicationId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Application not found"));

        historyService.deleteHistory(applicationId);
        applicationRepository.delete(application);
    }
    

@Transactional
public void deleteMyApplication(Integer applicationId, Integer jobSeekerId) {

    JobApplication application = applicationRepository.findById(applicationId)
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
