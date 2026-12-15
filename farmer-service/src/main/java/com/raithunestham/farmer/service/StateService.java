package com.raithunestham.farmer.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.raithunestham.farmer.entity.State;
import com.raithunestham.farmer.repository.StateRepository;

@Service
public class StateService {

    private final StateRepository stateRepository;

    public StateService(StateRepository stateRepository) {
        this.stateRepository = stateRepository;
    }

    public List<State> getAllStates() {
        return stateRepository.findAll();
    }
}