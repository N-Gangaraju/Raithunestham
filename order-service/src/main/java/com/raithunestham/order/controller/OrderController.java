package com.raithunestham.order.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.raithunestham.order.dto.request.PlaceOrderRequest;
import com.raithunestham.order.dto.response.OrderResponse;
import com.raithunestham.order.enums.OrderStatus;
import com.raithunestham.order.service.OrderService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/orders")
public class OrderController {

	private final OrderService orderService;

	public OrderController(OrderService orderService) {
		super();
		this.orderService = orderService;
	}

	@PostMapping
	public ResponseEntity<OrderResponse> placeOrder(
	        @RequestHeader("X-User-Id") Long buyerAuthUserId,
	        @Valid @RequestBody PlaceOrderRequest request) {

	    OrderResponse response =
	            orderService.placeOrder(buyerAuthUserId, request);

	    return ResponseEntity.status(HttpStatus.CREATED).body(response);
	}
	@GetMapping("/my-orders")
	public ResponseEntity<List<OrderResponse>> getMyOrders(
	        @RequestHeader("X-User-Id") Long buyerAuthUserId) {

	    List<OrderResponse> orders =
	            orderService.getMyOrders(buyerAuthUserId);

	    return ResponseEntity.ok(orders);
	}
	@GetMapping("/farmer-orders")
	public ResponseEntity<List<OrderResponse>> getFarmerOrders(
	        @RequestHeader("X-User-Id") Long farmerAuthUserId) {

	    List<OrderResponse> orders =
	            orderService.getFarmerOrders(farmerAuthUserId);

	    return ResponseEntity.ok(orders);
	}
	
	@PutMapping("/{orderId}/status")
	public ResponseEntity<OrderResponse> updateFarmerOrderStatus(
	        @RequestHeader("X-User-Id") Long farmerAuthUserId,
	        @PathVariable Long orderId,
	        @RequestParam OrderStatus status) {

	    OrderResponse response =
	            orderService.updateFarmerOrderStatus(
	                    farmerAuthUserId, orderId, status);

	    return ResponseEntity.ok(response);
	}
	@DeleteMapping("/{orderId}/cancel")
	public ResponseEntity<OrderResponse> cancelBuyerOrder(
	        @RequestHeader("X-User-Id") Long buyerAuthUserId,
	        @PathVariable Long orderId) {

	    OrderResponse response =
	            orderService.cancelBuyerOrder(buyerAuthUserId, orderId);

	    return ResponseEntity.ok(response);
	}
	@GetMapping("/admin/all")
	public List<OrderResponse> getAllOrdersForAdmin() {
	    return orderService.getAllOrdersForAdmin();
	}
	
}
