package com.raithunestham.farmer.controller;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.raithunestham.farmer.entity.Mandal;
import com.raithunestham.farmer.service.MandalService;

@RestController
@RequestMapping("/api/locations")
public class MandalController {

    private final MandalService mandalService;

    public MandalController(MandalService mandalService) {
        this.mandalService = mandalService;
    }

    @GetMapping("/districts/{districtId}/mandals")
    public List<Mandal> getMandalsByDistrictId(@PathVariable Long districtId) {
        return mandalService.getMandalsByDistrictId(districtId);
    }
}