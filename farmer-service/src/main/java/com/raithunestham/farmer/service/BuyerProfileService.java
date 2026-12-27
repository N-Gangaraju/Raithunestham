package com.raithunestham.farmer.service;

import org.springframework.stereotype.Service;

import com.raithunestham.farmer.entity.BuyerProfile;
import com.raithunestham.farmer.repository.BuyerProfileRepository;

@Service
public class BuyerProfileService {

    private final BuyerProfileRepository repository;

    public BuyerProfileService(BuyerProfileRepository repository) {
        this.repository = repository;
    }

    public BuyerProfile getProfile(Long userId) {
        return repository.findByAuthUserId(userId)
                .orElseThrow(() ->
                        new RuntimeException("Buyer profile not found"));
    }

    public BuyerProfile updateProfile(Long userId, String address) {

        if (address == null || address.isBlank()) {
            throw new RuntimeException("Address cannot be empty");
        }

        BuyerProfile profile = repository.findByAuthUserId(userId)
                .orElseGet(BuyerProfile::new);

        profile.setAuthUserId(userId);
        profile.setAddress(address);

        return repository.save(profile);
    }
}