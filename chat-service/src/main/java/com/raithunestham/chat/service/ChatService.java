package com.raithunestham.chat.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.raithunestham.chat.entity.ChatConversation;
import com.raithunestham.chat.entity.ChatMessage;
import com.raithunestham.chat.repository.ChatConversationRepository;
import com.raithunestham.chat.repository.ChatMessageRepository;

@Service
public class ChatService {

    private final ChatConversationRepository conversationRepository;
    private final ChatMessageRepository messageRepository;

    public ChatService(
            ChatConversationRepository conversationRepository,
            ChatMessageRepository messageRepository) {

        this.conversationRepository = conversationRepository;
        this.messageRepository = messageRepository;
    }

    // 1. Start or get existing conversation
    public ChatConversation startConversation(
            Long buyerId, Long farmerId) {

        return conversationRepository
                .findByBuyerAuthUserIdAndFarmerAuthUserId(
                        buyerId, farmerId)
                .orElseGet(() -> {

                    ChatConversation conversation =
                            new ChatConversation();

                    conversation.setBuyerAuthUserId(buyerId);
                    conversation.setFarmerAuthUserId(farmerId);

                    return conversationRepository.save(conversation);
                });
    }

    // 2. Send message
    public ChatMessage sendMessage(
            Long conversationId,
            Long senderId,
            String content) {

        ChatConversation conversation =
                conversationRepository.findById(conversationId)
                .orElseThrow(() ->
                        new RuntimeException("Conversation not found"));

        if (!conversation.getBuyerAuthUserId().equals(senderId)
                && !conversation.getFarmerAuthUserId().equals(senderId)) {

            throw new RuntimeException(
                    "You are not part of this conversation");
        }

        ChatMessage message = new ChatMessage();

        message.setConversationId(conversationId);
        message.setSenderAuthUserId(senderId);
        message.setContent(content);

        return messageRepository.save(message);
    }

    // 3. Get conversation messages
    public List<ChatMessage> getMessages(
            Long conversationId, Long userId) {

        ChatConversation conversation =
                conversationRepository.findById(conversationId)
                .orElseThrow(() ->
                        new RuntimeException("Conversation not found"));

        if (!conversation.getBuyerAuthUserId().equals(userId)
                && !conversation.getFarmerAuthUserId().equals(userId)) {

            throw new RuntimeException(
                    "You are not part of this conversation");
        }

        return messageRepository
                .findByConversationIdOrderBySentAtAsc(conversationId);
    }
    
    public List<ChatConversation> getMyConversations(Long userId) {
        return conversationRepository
                .findByBuyerAuthUserIdOrFarmerAuthUserIdOrderByCreatedAtDesc(
                        userId, userId);
    }
}