
package com.jobportal.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.jobportal.entity.ApplicationStatusHistory;
import com.jobportal.repository.ApplicationStatusHistoryRepository;

@Service
public class ApplicationStatusHistoryService {

    private final ApplicationStatusHistoryRepository historyRepository;

    public ApplicationStatusHistoryService(
            ApplicationStatusHistoryRepository historyRepository) {
        this.historyRepository = historyRepository;
    }

    public void saveStatusHistory(Integer applicationId, String status) {

        ApplicationStatusHistory history = new ApplicationStatusHistory();

        history.setApplicationId(applicationId);
        history.setStatus(status);

        historyRepository.save(history);
    }

    public List<ApplicationStatusHistory> getStatusHistory(Integer applicationId) {

        return historyRepository
                .findByApplicationIdOrderByChangedAtAsc(applicationId);
    }
    
    public void deleteHistory(Integer applicationId) {
        historyRepository.deleteByApplicationId(applicationId);
    }
}
