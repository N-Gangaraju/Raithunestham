package com.raithunestham.chat.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.raithunestham.chat.entity.ChatConversation;

public interface ChatConversationRepository
        extends JpaRepository<ChatConversation, Long> {

    Optional<ChatConversation> findByBuyerAuthUserIdAndFarmerAuthUserId(
            Long buyerAuthUserId,
            Long farmerAuthUserId);
    
    List<ChatConversation> findByBuyerAuthUserIdOrFarmerAuthUserIdOrderByCreatedAtDesc(
            Long buyerId, Long farmerId);
}