package com.raithunestham.farmer.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.raithunestham.farmer.dto.request.CreateFarmerProfileRequest;
import com.raithunestham.farmer.dto.response.FarmerProfileResponse;
import com.raithunestham.farmer.service.FarmerProfileService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/farmers/profile")
public class FarmerProfileController {

    private final FarmerProfileService farmerProfileService;

    public FarmerProfileController(FarmerProfileService farmerProfileService) {
        this.farmerProfileService = farmerProfileService;
    }

    // Create Farmer Profile
    @PostMapping
    public ResponseEntity<FarmerProfileResponse> createProfile(
            @RequestHeader("X-User-Id") Long authUserId,
            @Valid @RequestBody CreateFarmerProfileRequest request) {

        FarmerProfileResponse response =
                farmerProfileService.createFarmerProfile(authUserId, request);

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    // Get Farmer Profile
    @GetMapping
    public ResponseEntity<FarmerProfileResponse> getProfile(
            @RequestHeader("X-User-Id") Long authUserId) {

        FarmerProfileResponse response =
                farmerProfileService.getFarmerProfile(authUserId);

        return ResponseEntity.ok(response);
    }

    // Update Farmer Profile
    @PutMapping
    public ResponseEntity<FarmerProfileResponse> updateProfile(
            @RequestHeader("X-User-Id") Long authUserId,
            @Valid @RequestBody CreateFarmerProfileRequest request) {

        FarmerProfileResponse response =
                farmerProfileService.updateFarmerProfile(authUserId, request);

        return ResponseEntity.ok(response);
    }
}