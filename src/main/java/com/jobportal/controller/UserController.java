package com.jobportal.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestParam;

import com.jobportal.dto.ChangePasswordRequest;
import com.jobportal.dto.LoginRequest;
import com.jobportal.dto.LoginResponse;
import com.jobportal.entity.User;
import com.jobportal.security.JwtService;
import com.jobportal.service.UserService;

@RestController
@RequestMapping("/api/users")
public class UserController {

	private final UserService userService;
	private final JwtService jwtService;
	
	public UserController(UserService userService, JwtService jwtService) {
		this.userService = userService;
		this.jwtService = jwtService;
	}
	
	@PostMapping("/register")
	public ResponseEntity<User> registerUser(@RequestBody User user){
		User savedUser = userService.registerUser(user);
		
		return new ResponseEntity<>(savedUser, HttpStatus.CREATED);
	}
	
	@PostMapping("/login")
	public ResponseEntity<LoginResponse> loginUser(
	        @RequestBody LoginRequest loginRequest) {

	    User user = userService.loginUser(
	            loginRequest.getEmail(),
	            loginRequest.getPassword()
	    );

	    String token = jwtService.generateToken(user.getEmail());

	    LoginResponse response = new LoginResponse(
	            token,
	            user.getEmail(),
	            user.getRole()
	    );

	    return ResponseEntity.ok(response);
	}
	
	@GetMapping("/profile")
	public ResponseEntity<String> getProfile(){
		Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
		
		User user = (User) authentication.getPrincipal();
		
		return ResponseEntity.ok("Welcome : " + user.getName() + " ! Your Role is : " + user.getRole());
	}
	
	@PutMapping("/profile")
	public ResponseEntity<User> updateProfile(
	        @RequestParam String name) {

	    Authentication authentication =
	            SecurityContextHolder.getContext().getAuthentication();

	    User user = (User) authentication.getPrincipal();

	    User updatedUser =
	            userService.updateProfile(user.getId(), name);

	    return ResponseEntity.ok(updatedUser);
	}
	
	@PutMapping("/change-password")
	public ResponseEntity<String> changePassword(
	        @RequestBody ChangePasswordRequest request) {

	    Authentication authentication =
	            SecurityContextHolder.getContext().getAuthentication();

	    User user = (User) authentication.getPrincipal();

	    userService.changePassword(
	            user.getId(),
	            request.getOldPassword(),
	            request.getNewPassword()
	    );

	    return ResponseEntity.ok("Password changed successfully");
	}
}