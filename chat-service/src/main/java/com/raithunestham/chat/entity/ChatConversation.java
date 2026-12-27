package com.raithunestham.chat.entity;

import java.time.LocalDateTime;

import jakarta.persistence.*;

@Entity
@Table(name = "chat_conversations")
public class ChatConversation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long buyerAuthUserId;

    private Long farmerAuthUserId;

    private LocalDateTime createdAt = LocalDateTime.now();

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getBuyerAuthUserId() {
        return buyerAuthUserId;
    }

    public void setBuyerAuthUserId(Long buyerAuthUserId) {
        this.buyerAuthUserId = buyerAuthUserId;
    }

    public Long getFarmerAuthUserId() {
        return farmerAuthUserId;
    }

    public void setFarmerAuthUserId(Long farmerAuthUserId) {
        this.farmerAuthUserId = farmerAuthUserId;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
}