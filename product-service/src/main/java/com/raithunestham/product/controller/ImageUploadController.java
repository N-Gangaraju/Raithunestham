package com.raithunestham.product.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.raithunestham.product.service.ImageUploadService;

@RestController
@RequestMapping("/api/products/images")
public class ImageUploadController {

    @Autowired
    private ImageUploadService imageUploadService;

    @PostMapping
    public ResponseEntity<String> uploadImage(
            @RequestParam("file") MultipartFile file) {

        if (file.isEmpty()) {
            return ResponseEntity.badRequest().body("Please select an image");
        }

        // Maximum size: 5 MB
        if (file.getSize() > 5 * 1024 * 1024) {
            return ResponseEntity.badRequest()
                    .body("Image size must not exceed 5 MB");
        }

        // Allow image files only
        if (file.getContentType() == null
                || !file.getContentType().startsWith("image/")) {
            return ResponseEntity.badRequest()
                    .body("Only image files are allowed");
        }

        String imageUrl = imageUploadService.uploadImage(file);

        return ResponseEntity.ok(imageUrl);
    }
}
