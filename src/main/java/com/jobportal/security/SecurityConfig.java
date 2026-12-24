
package com.jobportal.security;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

@Configuration
public class SecurityConfig {

    private final JwtAuthenticationFilter jwtAuthenticationFilter;

    public SecurityConfig(JwtAuthenticationFilter jwtAuthenticationFilter) {
        this.jwtAuthenticationFilter = jwtAuthenticationFilter;
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {

        http
            .csrf(csrf -> csrf.disable())

            .exceptionHandling(exception -> exception

                // No Token / Invalid Authentication
                .authenticationEntryPoint((request, response, authException) -> {
                    response.setStatus(401);
                    response.setContentType("application/json");
                    response.getWriter().write(
                        "{\"message\":\"Unauthorized: Please login first\"}"
                    );
                })

                // Wrong Role
                .accessDeniedHandler((request, response, accessDeniedException) -> {
                    response.setStatus(403);
                    response.setContentType("application/json");
                    response.getWriter().write(
                        "{\"message\":\"Access Denied: Check User Role\"}"
                    );
                })
            )

            .authorizeHttpRequests(auth -> auth

                .requestMatchers(
                    "/api/users/register",
                    "/api/users/login"
                ).permitAll()

                .requestMatchers("/api/admin/**").hasRole("ADMIN")

                .requestMatchers("/api/applications/employer/**")
                    .hasRole("EMPLOYER")

                .requestMatchers("/api/employer/**")
                    .hasRole("EMPLOYER")

                .requestMatchers("/api/jobseeker/**")
                    .hasRole("JOB_SEEKER")

                .requestMatchers("/api/saved-jobs/**")
                    .hasRole("JOB_SEEKER")

                .requestMatchers("/api/notifications/**")
                    .hasRole("JOB_SEEKER")

                .requestMatchers(HttpMethod.POST, "/api/jobs/**")
                    .hasRole("EMPLOYER")

                .requestMatchers(HttpMethod.PUT, "/api/jobs/**")
                    .hasRole("EMPLOYER")

                .requestMatchers(HttpMethod.DELETE, "/api/jobs/**")
                    .hasRole("EMPLOYER")

                .requestMatchers(HttpMethod.GET, "/api/jobs/**")
                    .hasAnyRole("JOB_SEEKER", "EMPLOYER")

                .requestMatchers(HttpMethod.POST, "/api/applications/**")
                    .hasRole("JOB_SEEKER")

                .requestMatchers(HttpMethod.GET, "/api/applications/**")
                    .hasRole("JOB_SEEKER")

                .anyRequest().authenticated()
            )

            .sessionManagement(session -> session
                .sessionCreationPolicy(SessionCreationPolicy.STATELESS)
            )

            .addFilterBefore(
                jwtAuthenticationFilter,
                UsernamePasswordAuthenticationFilter.class
            );

        return http.build();
    }
}
