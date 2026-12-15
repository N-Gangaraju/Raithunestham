package com.raithunestham.farmer.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.raithunestham.farmer.entity.Village;
import com.raithunestham.farmer.repository.VillageRepository;

@Service
public class VillageService {

    private final VillageRepository villageRepository;

    public VillageService(VillageRepository villageRepository) {
        this.villageRepository = villageRepository;
    }

    public List<Village> getVillagesByMandalId(Long mandalId) {
        return villageRepository.findByMandal_Id(mandalId);
    }
}