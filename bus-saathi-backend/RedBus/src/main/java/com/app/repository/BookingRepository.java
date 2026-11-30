package com.app.repository;

import java.time.LocalDate;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.app.entity.Booking;

public interface BookingRepository extends JpaRepository<Booking, Long> {
	List<Booking> findByBusIdAndTravelDateAndStatus(Integer busId, LocalDate travelDate, String status);

	List<Booking> findByCustomerEmailOrderByBookedAtDesc(String customerEmail);

	List<Booking> findAllByOrderByBookedAtDesc();
}
