package com.raithunestham.auth.service;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.raithunestham.auth.dto.request.AdminBootstrapRequest;
import com.raithunestham.auth.entity.User;
import com.raithunestham.auth.enums.Role;
import com.raithunestham.auth.repository.UserRepository;

@Service
public class AdminBootstrapService {

    private final UserRepository userRepository;

    @Value("${admin.bootstrap.enabled}")
    private boolean bootstrapEnabled;

    @Value("${admin.bootstrap.key}")
    private String bootstrapKey;

    public AdminBootstrapService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Transactional
    public synchronized String createFirstAdmin(
            AdminBootstrapRequest request,
            String providedKey) {

        // 1. Check whether bootstrap is enabled
        if (!bootstrapEnabled) {
            throw new RuntimeException("Admin setup is disabled");
        }

        // 2. Verify the secret key
        boolean validKey = providedKey != null &&
                MessageDigest.isEqual(
                    bootstrapKey.getBytes(StandardCharsets.UTF_8),
                    providedKey.getBytes(StandardCharsets.UTF_8)
                );

        if (!validKey) {
            throw new RuntimeException("Invalid admin setup key");
        }

        // 3. Check whether an ADMIN already exists
        if (userRepository.existsByRole(Role.ADMIN)) {
            throw new RuntimeException("An ADMIN account already exists");
        }

        // 4. Find the registered user
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() ->
                    new RuntimeException("User not found"));

        // 5. Promote the user
        user.setRole(Role.ADMIN);

        userRepository.save(user);

        return "ADMIN account created successfully";
    }
}