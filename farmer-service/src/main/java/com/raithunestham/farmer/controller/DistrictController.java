package com.raithunestham.farmer.controller;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.raithunestham.farmer.entity.District;
import com.raithunestham.farmer.service.DistrictService;

@RestController
@RequestMapping("/api/locations")
public class DistrictController {

    private final DistrictService districtService;

    public DistrictController(DistrictService districtService) {
        this.districtService = districtService;
    }

    @GetMapping("/districts")
    public List<District> getAllDistricts() {
        return districtService.getAllDistricts();
    }
    
    @GetMapping("/states/{stateId}/districts")
    public List<District> getDistrictsByStateId(@PathVariable Long stateId) {
        return districtService.getDistrictsByStateId(stateId);
    }
}