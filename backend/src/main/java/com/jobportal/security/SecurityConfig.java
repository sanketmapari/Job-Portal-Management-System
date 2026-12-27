
package com.jobportal.security;

import java.util.Arrays;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

@Configuration
public class SecurityConfig {

    private final JwtAuthenticationFilter jwtAuthenticationFilter;

    public SecurityConfig(JwtAuthenticationFilter jwtAuthenticationFilter) {
        this.jwtAuthenticationFilter = jwtAuthenticationFilter;
    }

    // CORS Configuration
    @Bean
    public CorsConfigurationSource corsConfigurationSource() {

        CorsConfiguration configuration = new CorsConfiguration();

        configuration.setAllowedOrigins(
            Arrays.asList(
                "http://localhost:5173",
                "https://job-portal-frontend-jz6v.onrender.com"
            )
        );

        configuration.setAllowedMethods(
            Arrays.asList(
                "GET",
                "POST",
                "PUT",
                "DELETE",
                "OPTIONS"
            )
        );

        configuration.setAllowedHeaders(
            Arrays.asList(
                "Authorization",
                "Content-Type"
            )
        );

        configuration.setAllowCredentials(true);

        UrlBasedCorsConfigurationSource source =
            new UrlBasedCorsConfigurationSource();

        source.registerCorsConfiguration("/**", configuration);

        return source;
    }

    // Spring Security Configuration
    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http)
            throws Exception {

        http
            .cors(cors -> cors.configurationSource(corsConfigurationSource()))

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

                // Public Registration and Login APIs
                .requestMatchers(
                    "/api/users/register",
                    "/api/users/register-employer",
                    "/api/users/login"
                ).permitAll()

                // Admin APIs
                .requestMatchers("/api/admin/**")
                    .hasRole("ADMIN")

                // Employer APIs
                .requestMatchers("/api/applications/employer/**")
                    .hasRole("EMPLOYER")

                .requestMatchers("/api/employer/**")
                    .hasRole("EMPLOYER")

                // Job Seeker APIs
                .requestMatchers("/api/jobseeker/**")
                    .hasRole("JOB_SEEKER")

                .requestMatchers("/api/saved-jobs/**")
                    .hasRole("JOB_SEEKER")

                .requestMatchers("/api/notifications/**")
                    .hasRole("JOB_SEEKER")

                // Job APIs
                .requestMatchers(HttpMethod.POST, "/api/jobs/**")
                    .hasRole("EMPLOYER")

                .requestMatchers(HttpMethod.PUT, "/api/jobs/**")
                    .hasRole("EMPLOYER")

                .requestMatchers(HttpMethod.DELETE, "/api/jobs/**")
                    .hasRole("EMPLOYER")

                .requestMatchers(HttpMethod.GET, "/api/jobs/**")
                    .hasAnyRole("JOB_SEEKER", "EMPLOYER")

                // Application APIs
                .requestMatchers(HttpMethod.POST, "/api/applications/**")
                    .hasRole("JOB_SEEKER")

                .requestMatchers(HttpMethod.GET, "/api/applications/**")
                    .hasRole("JOB_SEEKER")

                // All other APIs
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
