package com.raithunestham.farmer.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.raithunestham.farmer.entity.BuyerProfile;
import com.raithunestham.farmer.service.BuyerProfileService;

@RestController
@RequestMapping("/api/farmers/buyer-profile")
public class BuyerProfileController {

    private final BuyerProfileService buyerProfileService;

    public BuyerProfileController(BuyerProfileService buyerProfileService) {
        this.buyerProfileService = buyerProfileService;
    }

    @GetMapping
    public ResponseEntity<BuyerProfile> getProfile(
            @RequestHeader("X-User-Id") Long userId) {

        return ResponseEntity.ok(
                buyerProfileService.getProfile(userId)
        );
    }

    @PutMapping
    public ResponseEntity<BuyerProfile> updateProfile(
            @RequestHeader("X-User-Id") Long userId,
            @RequestBody BuyerProfile request) {

        return ResponseEntity.ok(
                buyerProfileService.updateProfile(
                        userId,
                        request.getAddress()
                )
        );
    }
}