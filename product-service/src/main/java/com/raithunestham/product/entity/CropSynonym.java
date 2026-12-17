package com.raithunestham.product.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "crop_synonyms")
public class CropSynonym {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String canonicalCropName;

    @Column(nullable = false, unique = true)
    private String synonym;

    public CropSynonym() {
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getCanonicalCropName() {
        return canonicalCropName;
    }

    public void setCanonicalCropName(String canonicalCropName) {
        this.canonicalCropName = canonicalCropName;
    }

    public String getSynonym() {
        return synonym;
    }

    public void setSynonym(String synonym) {
        this.synonym = synonym;
    }
}