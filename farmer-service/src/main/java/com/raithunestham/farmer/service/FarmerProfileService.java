package com.raithunestham.farmer.service;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.raithunestham.farmer.dto.request.CreateFarmerProfileRequest;
import com.raithunestham.farmer.dto.response.FarmerProfileResponse;
import com.raithunestham.farmer.entity.*;
import com.raithunestham.farmer.repository.*;

@Service
public class FarmerProfileService {

    private final FarmerProfileRepository farmerProfileRepository;
    private final StateRepository stateRepository;
    private final DistrictRepository districtRepository;
    private final MandalRepository mandalRepository;
    private final VillageRepository villageRepository;

    public FarmerProfileService(
            FarmerProfileRepository farmerProfileRepository,
            StateRepository stateRepository,
            DistrictRepository districtRepository,
            MandalRepository mandalRepository,
            VillageRepository villageRepository) {

        this.farmerProfileRepository = farmerProfileRepository;
        this.stateRepository = stateRepository;
        this.districtRepository = districtRepository;
        this.mandalRepository = mandalRepository;
        this.villageRepository = villageRepository;
    }
    
    @Transactional
    public FarmerProfileResponse createFarmerProfile(
            Long authUserId,
            CreateFarmerProfileRequest request) {

        // 1. Check whether the farmer already has a profile
        if (farmerProfileRepository.existsByAuthUserId(authUserId)) {
            throw new RuntimeException("Farmer profile already exists!");
        }

        // 2. Find the selected state
        State state = stateRepository.findById(request.getStateId())
                .orElseThrow(() -> new RuntimeException("State not found!"));

        // 3. Find the selected district
        District district = districtRepository.findById(request.getDistrictId())
                .orElseThrow(() -> new RuntimeException("District not found!"));

        // 4. Verify district belongs to selected state
        if (!district.getState().getId().equals(state.getId())) {
            throw new RuntimeException("District does not belong to selected state!");
        }

        // 5. Find the selected mandal
        Mandal mandal = mandalRepository.findById(request.getMandalId())
                .orElseThrow(() -> new RuntimeException("Mandal not found!"));

        // 6. Verify mandal belongs to selected district
        if (!mandal.getDistrict().getId().equals(district.getId())) {
            throw new RuntimeException("Mandal does not belong to selected district!");
        }

        // 7. Find the selected village
        Village village = villageRepository.findById(request.getVillageId())
                .orElseThrow(() -> new RuntimeException("Village not found!"));

        // 8. Verify village belongs to selected mandal
        if (!village.getMandal().getId().equals(mandal.getId())) {
            throw new RuntimeException("Village does not belong to selected mandal!");
        }

        // 9. Create farmer profile
        FarmerProfile profile = new FarmerProfile();

        profile.setAuthUserId(authUserId);
        profile.setFarmName(request.getFarmName());
        profile.setAddress(request.getAddress());
        profile.setState(state);
        profile.setDistrict(district);
        profile.setMandal(mandal);
        profile.setVillage(village);

        // 10. Save profile
        FarmerProfile savedProfile = farmerProfileRepository.save(profile);

        // 11. Prepare response
        FarmerProfileResponse response = new FarmerProfileResponse();

        response.setId(savedProfile.getId());
        response.setAuthUserId(savedProfile.getAuthUserId());
        response.setFarmName(savedProfile.getFarmName());
        response.setAddress(savedProfile.getAddress());

        response.setStateId(state.getId());
        response.setStateName(state.getStateName());

        response.setDistrictId(district.getId());
        response.setDistrictName(district.getDistrictName());

        response.setMandalId(mandal.getId());
        response.setMandalName(mandal.getMandalName());

        response.setVillageId(village.getId());
        response.setVillageName(village.getVillageName());

        response.setCreatedAt(savedProfile.getCreatedAt());

        return response;
    }
    @Transactional(readOnly = true)
    public FarmerProfileResponse getFarmerProfile(Long authUserId) {

        FarmerProfile profile = farmerProfileRepository
                .findByAuthUserId(authUserId)
                .orElseThrow(() -> new org.springframework.web.server.ResponseStatusException(
                        org.springframework.http.HttpStatus.NOT_FOUND,
                        "Farmer profile not found!"
                ));

        FarmerProfileResponse response = new FarmerProfileResponse();

        response.setId(profile.getId());
        response.setAuthUserId(profile.getAuthUserId());
        response.setFarmName(profile.getFarmName());
        response.setAddress(profile.getAddress());

        response.setStateId(profile.getState().getId());
        response.setStateName(profile.getState().getStateName());

        response.setDistrictId(profile.getDistrict().getId());
        response.setDistrictName(profile.getDistrict().getDistrictName());

        response.setMandalId(profile.getMandal().getId());
        response.setMandalName(profile.getMandal().getMandalName());

        response.setVillageId(profile.getVillage().getId());
        response.setVillageName(profile.getVillage().getVillageName());

        response.setCreatedAt(profile.getCreatedAt());

        return response;
    }
    @Transactional
    public FarmerProfileResponse updateFarmerProfile(
            Long authUserId,
            CreateFarmerProfileRequest request) {

        // 1. Find existing farmer profile
        FarmerProfile profile = farmerProfileRepository
                .findByAuthUserId(authUserId)
                .orElseThrow(() -> new org.springframework.web.server.ResponseStatusException(
                        org.springframework.http.HttpStatus.NOT_FOUND,
                        "Farmer profile not found!"
                ));

        // 2. Find and validate state
        State state = stateRepository.findById(request.getStateId())
                .orElseThrow(() -> new RuntimeException("State not found!"));

        // 3. Find and validate district
        District district = districtRepository.findById(request.getDistrictId())
                .orElseThrow(() -> new RuntimeException("District not found!"));

        if (!district.getState().getId().equals(state.getId())) {
            throw new RuntimeException("District does not belong to selected state!");
        }

        // 4. Find and validate mandal
        Mandal mandal = mandalRepository.findById(request.getMandalId())
                .orElseThrow(() -> new RuntimeException("Mandal not found!"));

        if (!mandal.getDistrict().getId().equals(district.getId())) {
            throw new RuntimeException("Mandal does not belong to selected district!");
        }

        // 5. Find and validate village
        Village village = villageRepository.findById(request.getVillageId())
                .orElseThrow(() -> new RuntimeException("Village not found!"));

        if (!village.getMandal().getId().equals(mandal.getId())) {
            throw new RuntimeException("Village does not belong to selected mandal!");
        }

        // 6. Update profile information
        profile.setFarmName(request.getFarmName());
        profile.setAddress(request.getAddress());
        profile.setState(state);
        profile.setDistrict(district);
        profile.setMandal(mandal);
        profile.setVillage(village);

        // 7. Save updated profile
        farmerProfileRepository.save(profile);

        // 8. Return updated profile
        return getFarmerProfile(authUserId);
    }
}