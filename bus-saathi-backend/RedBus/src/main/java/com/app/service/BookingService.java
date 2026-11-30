package com.app.service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.*;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.app.entity.Booking;
import com.app.entity.Bus;
import com.app.repository.BookingRepository;
import com.app.repository.RedBusRepository;

@Service
public class BookingService {

	private static final Set<String> METHODS = Set.of("UPI", "CARD", "NETBANKING", "WALLET");

	@Autowired
	private BookingRepository bookings;
	@Autowired
	private RedBusRepository buses;

	private Bus bus(int busId) {
		return buses.findById(busId).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Bus not found"));
	}

	private LocalDate date(String d) {
		try {
			LocalDate date = LocalDate.parse(d);
			if (date.isBefore(LocalDate.now()))
				throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Travel date cannot be in the past");
			return date;
		} catch (RuntimeException e) {
			if (e instanceof ResponseStatusException r) throw r;
			throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid travel date");
		}
	}

	private Set<Integer> bookedSeats(int busId, LocalDate date) {
		Set<Integer> taken = new TreeSet<>();
		for (Booking b : bookings.findByBusIdAndTravelDateAndStatus(busId, date, "CONFIRMED"))
			for (String s : b.getSeats().split(",")) taken.add(Integer.parseInt(s.trim()));
		return taken;
	}

	public Map<String, Object> seatMap(int busId, String d) {
		Bus b = bus(busId);
		return Map.of("totalSeats", b.getTotalSeats(), "booked", bookedSeats(busId, date(d)));
	}

	/** Simulated payment: no real money is moved; a reference number is generated. */
	public synchronized Booking book(String email, Integer busId, String d, List<Integer> seats, String passenger,
			String method) {
		if (busId == null || seats == null || seats.isEmpty() || seats.size() > 6 || passenger == null || passenger.isBlank())
			throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Select 1 to 6 seats and enter the passenger name");
		if (method == null || !METHODS.contains(method.toUpperCase()))
			throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Choose a payment method");
		Bus b = bus(busId);
		if (b.getFare() == null || b.getFare() <= 0)
			throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Fare is not set for this bus");
		LocalDate date = date(d);
		Set<Integer> taken = bookedSeats(busId, date);
		for (int s : seats) {
			if (s < 1 || s > b.getTotalSeats())
				throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid seat " + s);
			if (taken.contains(s))
				throw new ResponseStatusException(HttpStatus.CONFLICT, "Seat " + s + " was just booked by someone else");
		}
		Booking bk = new Booking();
		bk.setBusId(busId);
		bk.setBusName(b.getBusName() != null ? b.getBusName() : b.getBusNo());
		bk.setOperator(b.getOperator());
		bk.setBoarding(b.getBoarding());
		bk.setDestination(b.getDestination());
		bk.setTravelDate(date);
		bk.setSeats(String.join(",", new TreeSet<>(seats).stream().map(String::valueOf).toList()));
		bk.setAmount(b.getFare() * new HashSet<>(seats).size());
		bk.setPassengerName(passenger.trim());
		bk.setCustomerEmail(email);
		bk.setPaymentMethod(method.toUpperCase());
		bk.setPaymentRef("PAY" + UUID.randomUUID().toString().substring(0, 8).toUpperCase());
		bk.setStatus("CONFIRMED");
		bk.setBookedAt(LocalDateTime.now());
		return bookings.save(bk);
	}

	public List<Booking> mine(String email) { return bookings.findByCustomerEmailOrderByBookedAtDesc(email); }

	public List<Booking> all() { return bookings.findAllByOrderByBookedAtDesc(); }

	public Booking cancel(String email, Long id) {
		Booking b = bookings.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Booking not found"));
		if (!b.getCustomerEmail().equals(email))
			throw new ResponseStatusException(HttpStatus.FORBIDDEN, "This is not your booking");
		if (b.getTravelDate().isBefore(LocalDate.now()))
			throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Past trips cannot be cancelled");
		b.setStatus("CANCELLED");
		return bookings.save(b);
	}
}
