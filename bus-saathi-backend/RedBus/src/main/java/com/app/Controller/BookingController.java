package com.app.Controller;

import java.security.Principal;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.app.entity.Booking;
import com.app.service.BookingService;

@RestController
@RequestMapping("/api/bookings")
public class BookingController {

	public record BookingRequest(Integer busId, String travelDate, List<Integer> seats, String passengerName,
			String paymentMethod) {}

	@Autowired
	private BookingService service;

	@GetMapping("/seats/{busId}")
	public Map<String, Object> seats(@PathVariable int busId, @RequestParam String date) {
		return service.seatMap(busId, date);
	}

	@PostMapping
	public ResponseEntity<Booking> book(@RequestBody BookingRequest r, Principal p) {
		return ResponseEntity.status(201)
				.body(service.book(p.getName(), r.busId(), r.travelDate(), r.seats(), r.passengerName(), r.paymentMethod()));
	}

	@GetMapping("/my")
	public List<Booking> mine(Principal p) { return service.mine(p.getName()); }

	@PutMapping("/{id}/cancel")
	public Booking cancel(@PathVariable Long id, Principal p) { return service.cancel(p.getName(), id); }

	@GetMapping
	public List<Booking> all() { return service.all(); }
}
