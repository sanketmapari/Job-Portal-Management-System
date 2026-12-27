
package com.jobportal.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import com.jobportal.dto.NotificationResponse;
import com.jobportal.entity.Notification;
import com.jobportal.entity.User;
import com.jobportal.service.NotificationService;

@RestController
@RequestMapping("/api/notifications")
public class NotificationController {

    private final NotificationService notificationService;

    public NotificationController(
            NotificationService notificationService) {
        this.notificationService = notificationService;
    }

    // Get logged-in user's notifications
    @GetMapping("/my")
    public ResponseEntity<List<NotificationResponse>> getMyNotifications(
            Authentication authentication) {

        User user = (User) authentication.getPrincipal();

        List<NotificationResponse> response =
                notificationService.getMyNotifications(user.getId())
                .stream()
                .map(this::convertToDTO)
                .toList();

        return ResponseEntity.ok(response);
    }

    // Get unread notifications
    @GetMapping("/unread")
    public ResponseEntity<List<NotificationResponse>> getUnreadNotifications(
            Authentication authentication) {

        User user = (User) authentication.getPrincipal();

        List<NotificationResponse> response =
                notificationService.getUnreadNotifications(user.getId())
                .stream()
                .map(this::convertToDTO)
                .toList();

        return ResponseEntity.ok(response);
    }

    // Mark one notification as read
    @PutMapping("/{notificationId}/read")
    public ResponseEntity<NotificationResponse> markAsRead(
            @PathVariable Integer notificationId,
            Authentication authentication) {

        User user = (User) authentication.getPrincipal();

        Notification notification =
                notificationService.markAsRead(
                        notificationId, user.getId());

        return ResponseEntity.ok(convertToDTO(notification));
    }

    // Mark all notifications as read
    @PutMapping("/read-all")
    public ResponseEntity<String> markAllAsRead(
            Authentication authentication) {

        User user = (User) authentication.getPrincipal();

        notificationService.markAllAsRead(user.getId());

        return ResponseEntity.ok(
                "All notifications marked as read");
    }

    // Delete notification
    @DeleteMapping("/{notificationId}")
    public ResponseEntity<String> deleteNotification(
            @PathVariable Integer notificationId,
            Authentication authentication) {

        User user = (User) authentication.getPrincipal();

        notificationService.deleteNotification(
                notificationId, user.getId());

        return ResponseEntity.ok(
                "Notification deleted successfully");
    }

    // Convert Entity to DTO
    private NotificationResponse convertToDTO(
            Notification notification) {

        return new NotificationResponse(
                notification.getId(),
                notification.getMessage(),
                notification.isRead(),
                notification.getCreatedAt());
    }
}
