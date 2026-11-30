package com.app.service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.http.HttpMethod;
import org.springframework.stereotype.Repository;
import org.springframework.web.client.RestTemplate;

import com.app.entity.Bus;
import com.app.repository.RedBusRepository;

@Repository
public class RedBusService implements RedBusServiceI {

	@Autowired
	private RedBusRepository rr;
	
	  @Autowired
	    private RestTemplate rt;

	@Override
	public Bus createData(Bus b) {
		Bus s = rr.save(b);
		return s;
	}

	@Override
	public List<Bus> getAll() {
		List<Bus> bus = rr.findAll();
		return bus;
	}

	@Override
	public Bus updateBus(int busId, Bus updatedBus) {

		Bus existingBus = rr.findById(busId).orElseThrow(() -> new RuntimeException("Bus not found: " + busId));

		existingBus.setBusNo(updatedBus.getBusNo());
		existingBus.setBoarding(updatedBus.getBoarding());
		existingBus.setDestination(updatedBus.getDestination());
	    existingBus.setBusName(updatedBus.getBusName());existingBus.setOperator(updatedBus.getOperator());existingBus.setDepartureTime(updatedBus.getDepartureTime());existingBus.setArrivalTime(updatedBus.getArrivalTime());existingBus.setFare(updatedBus.getFare());existingBus.setTotalSeats(updatedBus.getTotalSeats());

		return rr.save(existingBus);
	}

	@Override
	public void deleteBus(int busId) {
	    Bus bus = rr.findById(busId)
	            .orElseThrow(() ->
	                    new RuntimeException("RedBus bus not found: " + busId));

	    rr.delete(bus);
	}
	 @Override
	    public List<List<Bus>> searchBuses(
	            String boarding, String destination) {

	        // Neeta service URL
	        String neetaUrl =
	                "http://localhost:9091/api/neeta/searchbuses/"
	                + boarding + "/" + destination;

	        // Purple service URL
	        String purpleUrl =
	                "http://localhost:9092/api/purple/searchbuses/"
	                + boarding + "/" + destination;

	        // Call Neeta service
	        List<Bus> neetaBuses = rt.exchange(
	                neetaUrl,
	                HttpMethod.GET,
	                null,
	                new ParameterizedTypeReference<List<Bus>>() {}
	        ).getBody();

	        // Call Purple service
	        List<Bus> purpleBuses = rt.exchange(
	                purpleUrl,
	                HttpMethod.GET,
	                null,
	                new ParameterizedTypeReference<List<Bus>>() {}
	        ).getBody();

	        // Combine results
	        List<List<Bus>> allBuses = new ArrayList<>();

	        allBuses.add(neetaBuses);
	        allBuses.add(purpleBuses);

	        return allBuses;
	    }

}
