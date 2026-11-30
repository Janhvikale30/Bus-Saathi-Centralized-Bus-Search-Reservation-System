package com.app.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.app.entity.Admin;
import com.app.entity.User;
import com.app.repository.AdminRepository;
import com.app.repository.UserRepository;

@Service
public class AuthService {

	@Autowired
	private UserRepository users;
	@Autowired
	private AdminRepository admins;
	@Autowired
	private PasswordEncoder encoder;

	public User registerCustomer(String name, String email, String password) {
		if (name == null || name.isBlank() || email == null || !email.contains("@")
				|| password == null || password.length() < 6)
			throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
					"Enter a name, a valid email and a password of at least 6 characters");
		String mail = email.trim().toLowerCase();
		if (users.existsByEmail(mail))
			throw new ResponseStatusException(HttpStatus.CONFLICT, "Email is already registered");
		return users.save(new User(name.trim(), mail, encoder.encode(password)));
	}

	public User loginCustomer(String email, String password) {
		User u = users.findByEmail(email == null ? "" : email.trim().toLowerCase())
				.orElseThrow(() -> new BadCredentialsException("Invalid email or password"));
		if (!encoder.matches(password, u.getPassword()))
			throw new BadCredentialsException("Invalid email or password");
		return u;
	}

	public Admin loginAdmin(String username, String password) {
		Admin a = admins.findByUsername(username == null ? "" : username.trim())
				.orElseThrow(() -> new BadCredentialsException("Invalid username or password"));
		if (!encoder.matches(password, a.getPassword()))
			throw new BadCredentialsException("Invalid username or password");
		return a;
	}
}
