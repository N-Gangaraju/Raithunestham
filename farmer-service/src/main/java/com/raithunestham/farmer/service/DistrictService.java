package com.raithunestham.farmer.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.raithunestham.farmer.entity.District;
import com.raithunestham.farmer.repository.DistrictRepository;

@Service
public class DistrictService {

    private final DistrictRepository districtRepository;

    public DistrictService(DistrictRepository districtRepository) {
        this.districtRepository = districtRepository;
    }

    public List<District> getAllDistricts() 
    {
        return districtRepository.findAll();
    }
    public List<District> getDistrictsByStateId(Long stateId) {
        return districtRepository.findByState_Id(stateId);
    }
}