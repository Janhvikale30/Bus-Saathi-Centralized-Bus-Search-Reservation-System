package com.app.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.app.entity.Bus;

@Repository
public interface PurpleRepository extends JpaRepository<Bus, Integer>{

	List<Bus> findByBoardingAndDestinationIgnoreCase(String boarding, String destination);

}
