package com.jobportal;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import com.jobportal.entity.User;
import com.jobportal.repository.UserRepository;
import com.jobportal.service.UserService;

@Component
public class AdminSetup implements CommandLineRunner {

    private final UserService userService;
    private final UserRepository userRepository;

    public AdminSetup(UserService userService,
                      UserRepository userRepository) {
        this.userService = userService;
        this.userRepository = userRepository;
    }

    @Override
    public void run(String... args) throws Exception {

        if (!userRepository.existsByEmail("admin@jobportal.com")) {

            User admin = new User();

            admin.setName("Admin");
            admin.setEmail("admin@jobportal.com");
            admin.setPassword("Admin@123");

            userService.createAdmin(admin);

            System.out.println("Admin account created successfully!");

        } else {
            System.out.println("Admin account already exists!");
        }
    }
}