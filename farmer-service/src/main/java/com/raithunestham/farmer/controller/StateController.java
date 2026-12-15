package com.raithunestham.farmer.controller;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.raithunestham.farmer.entity.State;
import com.raithunestham.farmer.service.StateService;

@RestController
@RequestMapping("/api/locations")
public class StateController 
{
	private final StateService stateService;

	public StateController(StateService stateService) {
		
		this.stateService = stateService;
	}
	@GetMapping("/states")
	public List<State> getAllStates()
	{
		return stateService.getAllStates();
	}
	
	
}
