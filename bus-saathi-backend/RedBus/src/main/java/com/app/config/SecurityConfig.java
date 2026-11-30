package com.app.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.HttpStatusEntryPoint;

@Configuration
@EnableWebSecurity
public class SecurityConfig {

	@Bean
	public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
		http
			.csrf(csrf -> csrf.disable())
			.cors(Customizer.withDefaults())
			.exceptionHandling(e -> e.authenticationEntryPoint(new HttpStatusEntryPoint(HttpStatus.UNAUTHORIZED)))
			.authorizeHttpRequests(auth -> auth
				.requestMatchers(HttpMethod.OPTIONS, "/**").permitAll()
				.requestMatchers("/api/auth/**", "/api/redbus/register", "/api/redbus/login").permitAll()
				// customers and admins can browse buses and see seats
				.requestMatchers(HttpMethod.GET, "/api/redbus/getAll", "/api/redbus/searchbuses/**", "/api/bookings/seats/**")
					.hasAnyRole("CUSTOMER", "ADMIN")
				// only customers book, view own tickets and cancel
				.requestMatchers(HttpMethod.POST, "/api/bookings").hasRole("CUSTOMER")
				.requestMatchers("/api/bookings/my", "/api/bookings/*/cancel").hasRole("CUSTOMER")
				// admin: all bookings and bus management
				.requestMatchers(HttpMethod.GET, "/api/bookings").hasRole("ADMIN")
				.requestMatchers("/api/redbus/**").hasRole("ADMIN")
				.anyRequest().permitAll());
		return http.build();
	}
}
