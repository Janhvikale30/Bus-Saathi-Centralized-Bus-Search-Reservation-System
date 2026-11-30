package com.app.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;

@Entity
public class Bus {
	@Id
	private Integer busId;
	private String busNo;
	private String busName;
	private String operator;
	private String boarding;
	private String destination;
	private String departureTime;
	private String arrivalTime;
	private Double fare;
	private Integer totalSeats;

	public Bus() {
	}

	public Integer getBusId() { return busId; }
	public void setBusId(Integer busId) { this.busId = busId; }
	public String getBusNo() { return busNo; }
	public void setBusNo(String busNo) { this.busNo = busNo; }
	public String getBusName() { return busName; }
	public void setBusName(String busName) { this.busName = busName; }
	public String getOperator() { return operator; }
	public void setOperator(String operator) { this.operator = operator; }
	public String getBoarding() { return boarding; }
	public void setBoarding(String boarding) { this.boarding = boarding; }
	public String getDestination() { return destination; }
	public void setDestination(String destination) { this.destination = destination; }
	public String getDepartureTime() { return departureTime; }
	public void setDepartureTime(String departureTime) { this.departureTime = departureTime; }
	public String getArrivalTime() { return arrivalTime; }
	public void setArrivalTime(String arrivalTime) { this.arrivalTime = arrivalTime; }
	public Double getFare() { return fare; }
	public void setFare(Double fare) { this.fare = fare; }
	public Integer getTotalSeats() { return totalSeats == null ? 40 : totalSeats; }
	public void setTotalSeats(Integer totalSeats) { this.totalSeats = totalSeats; }
}
