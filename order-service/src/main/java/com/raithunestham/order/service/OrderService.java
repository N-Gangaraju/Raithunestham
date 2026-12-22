package com.raithunestham.order.service;

import java.math.BigDecimal;
import java.util.List;

import org.springframework.stereotype.Service;

import com.raithunestham.order.client.ProductClient;
import com.raithunestham.order.dto.request.PlaceOrderRequest;
import com.raithunestham.order.dto.response.OrderResponse;
import com.raithunestham.order.dto.response.ProductDetailsResponse;
import com.raithunestham.order.entity.Order;
import com.raithunestham.order.enums.OrderStatus;
import com.raithunestham.order.exception.InsufficientStockException;
import com.raithunestham.order.repository.OrderRepository;

@Service
public class OrderService {

	private OrderRepository orderRepository;
	private ProductClient productClient;
	
	 public OrderService(OrderRepository orderRepository,
		             ProductClient productClient) {
		this.orderRepository = orderRepository;
		this.productClient = productClient;
		}
	public OrderResponse placeOrder(Long buyerAuthUserId,
            PlaceOrderRequest request) 
	{
				
				// 1. Get product details from Product Service
				ProductDetailsResponse product =
				productClient.getProductById(request.getProductId());
				
				// 2. Check product availability
				if (!product.isActive()) {
				throw new RuntimeException("Product is not available");
				}
				
				
				// 3. Prevent farmers from buying their own products
				if (buyerAuthUserId.equals(product.getFarmerAuthUserId())) {
				throw new RuntimeException("You cannot order your own product");
				}
				
				// 4 Quantity check
				try {
				    productClient.reduceStock(
				            product.getId(),
				            request.getQuantity()
				    );
				} catch (feign.FeignException e) {
					 if (e.status() == 400) {
					        throw new InsufficientStockException("Insufficient stock or product unavailable");
					    }

					    throw new RuntimeException("Product Service is unavailable");
				}
				
				// 5. Calculate total amount
				BigDecimal totalAmount =
				product.getPricePerUnit().multiply(request.getQuantity());
				
				// 6. Create order
				Order order = new Order();
				
				order.setBuyerAuthUserId(buyerAuthUserId);
				order.setFarmerAuthUserId(product.getFarmerAuthUserId());
				order.setProductId(product.getId());
				order.setCropName(product.getCropName());
				order.setQuantity(request.getQuantity());
				order.setUnit(product.getUnit());
				order.setPricePerUnit(product.getPricePerUnit());
				order.setTotalAmount(totalAmount);
				order.setDeliveryAddress(request.getDeliveryAddress());
				order.setStatus(OrderStatus.PLACED);
				
					try {
					    Order savedOrder = orderRepository.save(order);
					    return mapToResponse(savedOrder);
	
					} catch (RuntimeException exception) {
	
					    try {
					        productClient.restoreStock(
					                product.getId(),
					                request.getQuantity()
					        );
					    } catch (Exception restoreException) {
					        exception.addSuppressed(restoreException);
					    }
	
					    throw exception;
					}
				}
			private OrderResponse mapToResponse(Order order) 
			{
		
			    OrderResponse response = new OrderResponse();
		
			    response.setId(order.getId());
			    response.setBuyerAuthUserId(order.getBuyerAuthUserId());
			    response.setFarmerAuthUserId(order.getFarmerAuthUserId());
			    response.setProductId(order.getProductId());
			    response.setCropName(order.getCropName());
			    response.setQuantity(order.getQuantity());
			    response.setUnit(order.getUnit());
			    response.setPricePerUnit(order.getPricePerUnit());
			    response.setTotalAmount(order.getTotalAmount());
			    response.setDeliveryAddress(order.getDeliveryAddress());
			    response.setStatus(order.getStatus());
			    response.setCreatedAt(order.getCreatedAt());
		
			    return response;
			}
			public List<OrderResponse> getMyOrders(Long buyerAuthUserId) {

			    List<Order> orders =
			            orderRepository.findByBuyerAuthUserId(buyerAuthUserId);

			    return orders.stream()
			            .map(this::mapToResponse)
			            .toList();
			}
			public List<OrderResponse> getFarmerOrders(Long farmerAuthUserId) {

			    List<Order> orders =
			            orderRepository.findByFarmerAuthUserId(farmerAuthUserId);

			    return orders.stream()
			            .map(this::mapToResponse)
			            .toList();
			}
			public OrderResponse updateFarmerOrderStatus(
			        Long farmerAuthUserId,
			        Long orderId,
			        OrderStatus newStatus) {

			    // 1. Find order
			    Order order = orderRepository.findById(orderId)
			            .orElseThrow(() ->
			                    new RuntimeException("Order not found"));

			    // 2. Verify farmer ownership
			    if (!order.getFarmerAuthUserId().equals(farmerAuthUserId)) {
			        throw new RuntimeException("You cannot modify this order");
			    }

			 // Validate order status transition
			    OrderStatus currentStatus = order.getStatus();

			    boolean validTransition =
			            (currentStatus == OrderStatus.PLACED
			                    && (newStatus == OrderStatus.ACCEPTED
			                        || newStatus == OrderStatus.REJECTED))
			            ||
			            (currentStatus == OrderStatus.ACCEPTED
			                    && newStatus == OrderStatus.SHIPPED)
			            ||
			            (currentStatus == OrderStatus.SHIPPED
			                    && newStatus == OrderStatus.DELIVERED);

			    if (!validTransition) {
			        throw new IllegalStateException(
			                "Invalid status transition: "
			                + currentStatus + " to " + newStatus);
			    }

			    // 5. Restore stock if farmer rejects
			    if (newStatus == OrderStatus.REJECTED) {
			        productClient.restoreStock(
			                order.getProductId(),
			                order.getQuantity()
			        );
			    }

			    // 6. Update order status
			    order.setStatus(newStatus);

			    Order updatedOrder = orderRepository.save(order);

			    return mapToResponse(updatedOrder);
			}
			
			public OrderResponse cancelBuyerOrder(Long buyerAuthUserId, Long orderId) {

			    // 1. Find order
			    Order order = orderRepository.findById(orderId)
			            .orElseThrow(() ->
			                    new RuntimeException("Order not found"));

			    // 2. Verify buyer ownership
			    if (!order.getBuyerAuthUserId().equals(buyerAuthUserId)) {
			        throw new RuntimeException("You cannot cancel this order");
			    }

			    // 3. Allow cancellation only for PLACED or ACCEPTED orders
			    if (order.getStatus() != OrderStatus.PLACED
			            && order.getStatus() != OrderStatus.ACCEPTED) {
			        throw new RuntimeException("This order cannot be cancelled");
			    }

			    // 4. Restore product stock
			    productClient.restoreStock(
			            order.getProductId(),
			            order.getQuantity()
			    );

			    // 5. Update order status
			    order.setStatus(OrderStatus.CANCELLED);

			    Order cancelledOrder = orderRepository.save(order);

			    return mapToResponse(cancelledOrder);
			}
			public List<OrderResponse> getAllOrdersForAdmin() {

			    List<Order> orders = orderRepository.findAll();

			    return orders.stream()
			            .map(this::mapToResponse)
			            .toList();
			}
}
