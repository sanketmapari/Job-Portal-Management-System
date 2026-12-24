
package com.jobportal.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.jobportal.entity.ApplicationStatusHistory;

public interface ApplicationStatusHistoryRepository
        extends JpaRepository<ApplicationStatusHistory, Integer> {

    List<ApplicationStatusHistory> findByApplicationIdOrderByChangedAtAsc(
            Integer applicationId);
    
    void deleteByApplicationId(Integer applicationId);
}
