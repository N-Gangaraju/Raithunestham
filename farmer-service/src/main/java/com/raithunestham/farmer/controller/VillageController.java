package com.raithunestham.farmer.controller;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.raithunestham.farmer.entity.Village;
import com.raithunestham.farmer.service.VillageService;

@RestController
@RequestMapping("/api/locations")
public class VillageController {

    private final VillageService villageService;

    public VillageController(VillageService villageService) {
        this.villageService = villageService;
    }

    @GetMapping("/mandals/{mandalId}/villages")
    public List<Village> getVillagesByMandalId(@PathVariable Long mandalId) {
        return villageService.getVillagesByMandalId(mandalId);
    }
}