package com.app.entity;

import java.time.LocalDate;
import java.time.LocalDateTime;

import jakarta.persistence.*;

@Entity
@Table(name = "bookings")
public class Booking {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;
	private Integer busId;
	private String busName;
	private String operator;
	private String boarding;
	private String destination;
	private LocalDate travelDate;
	private String seats; // e.g. "3,4"
	private Double amount;
	private String passengerName;
	private String customerEmail;
	private String paymentMethod;
	private String paymentRef;
	private String status; // CONFIRMED or CANCELLED
	private LocalDateTime bookedAt;

	public Long getId() { return id; }
	public void setId(Long id) { this.id = id; }
	public Integer getBusId() { return busId; }
	public void setBusId(Integer busId) { this.busId = busId; }
	public String getBusName() { return busName; }
	public void setBusName(String busName) { this.busName = busName; }
	public String getOperator() { return operator; }
	public void setOperator(String operator) { this.operator = operator; }
	public String getBoarding() { return boarding; }
	public void setBoarding(String boarding) { this.boarding = boarding; }
	public String getDestination() { return destination; }
	public void setDestination(String destination) { this.destination = destination; }
	public LocalDate getTravelDate() { return travelDate; }
	public void setTravelDate(LocalDate travelDate) { this.travelDate = travelDate; }
	public String getSeats() { return seats; }
	public void setSeats(String seats) { this.seats = seats; }
	public Double getAmount() { return amount; }
	public void setAmount(Double amount) { this.amount = amount; }
	public String getPassengerName() { return passengerName; }
	public void setPassengerName(String passengerName) { this.passengerName = passengerName; }
	public String getCustomerEmail() { return customerEmail; }
	public void setCustomerEmail(String customerEmail) { this.customerEmail = customerEmail; }
	public String getPaymentMethod() { return paymentMethod; }
	public void setPaymentMethod(String paymentMethod) { this.paymentMethod = paymentMethod; }
	public String getPaymentRef() { return paymentRef; }
	public void setPaymentRef(String paymentRef) { this.paymentRef = paymentRef; }
	public String getStatus() { return status; }
	public void setStatus(String status) { this.status = status; }
	public LocalDateTime getBookedAt() { return bookedAt; }
	public void setBookedAt(LocalDateTime bookedAt) { this.bookedAt = bookedAt; }
}
