package com.raithunestham.farmer.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.raithunestham.farmer.entity.Mandal;
import com.raithunestham.farmer.repository.MandalRepository;

@Service
public class MandalService {

    private final MandalRepository mandalRepository;

    public MandalService(MandalRepository mandalRepository) {
        this.mandalRepository = mandalRepository;
    }

    public List<Mandal> getMandalsByDistrictId(Long districtId) {
        return mandalRepository.findByDistrict_Id(districtId);
    }
}