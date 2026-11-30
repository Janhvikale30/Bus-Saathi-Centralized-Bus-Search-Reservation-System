package com.app.Controller;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AnonymousAuthenticationToken;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContext;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.context.HttpSessionSecurityContextRepository;
import org.springframework.web.bind.annotation.*;

import com.app.entity.Admin;
import com.app.entity.User;
import com.app.service.AuthService;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

	public record RegisterBody(String name, String email, String password) {}
	public record CustomerLoginBody(String email, String password) {}
	public record AdminLoginBody(String username, String password) {}

	@Autowired
	private AuthService service;

	@PostMapping("/customer/register")
	public ResponseEntity<Map<String, Object>> register(@RequestBody RegisterBody r) {
		User u = service.registerCustomer(r.name(), r.email(), r.password());
		return ResponseEntity.status(201).body(Map.of("id", u.getUserId(), "name", u.getName(), "email", u.getEmail()));
	}

	@PostMapping("/customer/login")
	public Map<String, Object> customerLogin(@RequestBody CustomerLoginBody r, HttpServletRequest req, HttpServletResponse res) {
		User u = service.loginCustomer(r.email(), r.password());
		startSession(u.getEmail(), "ROLE_CUSTOMER", req, res);
		return Map.of("name", u.getName(), "role", "CUSTOMER");
	}

	@PostMapping("/admin/login")
	public Map<String, Object> adminLogin(@RequestBody AdminLoginBody r, HttpServletRequest req, HttpServletResponse res) {
		Admin a = service.loginAdmin(r.username(), r.password());
		startSession(a.getUsername(), "ROLE_ADMIN", req, res);
		return Map.of("name", a.getName(), "role", "ADMIN");
	}

	@GetMapping("/me")
	public ResponseEntity<Map<String, String>> me() {
		Authentication a = SecurityContextHolder.getContext().getAuthentication();
		if (a == null || a instanceof AnonymousAuthenticationToken || !a.isAuthenticated())
			return ResponseEntity.status(401).body(Map.of("error", "Not logged in"));
		String role = a.getAuthorities().iterator().next().getAuthority().replace("ROLE_", "");
		return ResponseEntity.ok(Map.of("name", a.getName(), "role", role));
	}

	@PostMapping("/logout")
	public Map<String, String> logout(HttpServletRequest req) {
		if (req.getSession(false) != null) req.getSession(false).invalidate();
		SecurityContextHolder.clearContext();
		return Map.of("message", "Logged out");
	}

	private void startSession(String principal, String role, HttpServletRequest req, HttpServletResponse res) {
		if (req.getSession(false) != null) req.changeSessionId();
		SecurityContext ctx = SecurityContextHolder.createEmptyContext();
		ctx.setAuthentication(new UsernamePasswordAuthenticationToken(principal, null, List.of(new SimpleGrantedAuthority(role))));
		SecurityContextHolder.setContext(ctx);
		new HttpSessionSecurityContextRepository().saveContext(ctx, req, res);
	}
}
