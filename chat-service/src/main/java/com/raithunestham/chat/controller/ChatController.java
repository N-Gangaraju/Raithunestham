package com.raithunestham.chat.controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.raithunestham.chat.dto.request.SendMessageRequest;
import com.raithunestham.chat.entity.ChatConversation;
import com.raithunestham.chat.entity.ChatMessage;
import com.raithunestham.chat.service.ChatService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/chat")
public class ChatController {

    private final ChatService chatService;

    public ChatController(ChatService chatService) {
        this.chatService = chatService;
    }

    // Start conversation
    @PostMapping("/conversations")
    public ChatConversation startConversation(
            @RequestHeader("X-User-Id") Long buyerId,
            @RequestParam Long farmerId) {

        return chatService.startConversation(buyerId, farmerId);
    }

    // Send message
    @PostMapping("/conversations/{conversationId}/messages")
    public ChatMessage sendMessage(
            @PathVariable Long conversationId,
            @RequestHeader("X-User-Id") Long senderId,
           @Valid @RequestBody SendMessageRequest request) {

        return chatService.sendMessage(
                conversationId, senderId, request.getContent());
    }
    @GetMapping("/conversations")
    public List<ChatConversation> getMyConversations(
            @RequestHeader("X-User-Id") Long userId) {

        return chatService.getMyConversations(userId);
    }

    // Get conversation messages
    @GetMapping("/conversations/{conversationId}/messages")
    public List<ChatMessage> getMessages(
            @PathVariable Long conversationId,
            @RequestHeader("X-User-Id") Long userId) {

        return chatService.getMessages(conversationId, userId);
    }
}