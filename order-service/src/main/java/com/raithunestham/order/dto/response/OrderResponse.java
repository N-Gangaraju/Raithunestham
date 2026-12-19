package com.raithunestham.order.dto.response;

import java.math.BigDecimal;
import java.time.LocalDateTime;

import com.raithunestham.order.enums.OrderStatus;

public class OrderResponse {

	private Long id;
	private Long buyerAuthUserId;
	private Long farmerAuthUserId;
	private Long productId;
	private String cropName;
	private BigDecimal quantity;
	private String unit;
	private BigDecimal pricePerUnit;
	private BigDecimal totalAmount;
	private String deliveryAddress;
	private OrderStatus status;
	private LocalDateTime createdAt;
	
	public OrderResponse() {
	    super();
	}
	public OrderResponse(Long id, Long buyerAuthUserId, Long farmerAuthUserId, Long productId, String cropName,
			BigDecimal quantity, String unit, BigDecimal pricePerUnit, BigDecimal totalAmount, String deliveryAddress,
			OrderStatus status, LocalDateTime createdAt) {
	
		this.id = id;
		this.buyerAuthUserId = buyerAuthUserId;
		this.farmerAuthUserId = farmerAuthUserId;
		this.productId = productId;
		this.cropName = cropName;
		this.quantity = quantity;
		this.unit = unit;
		this.pricePerUnit = pricePerUnit;
		this.totalAmount = totalAmount;
		this.deliveryAddress = deliveryAddress;
		this.status = status;
		this.createdAt = createdAt;
	}
	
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
	public Long getProductId() {
		return productId;
	}
	public void setProductId(Long productId) {
		this.productId = productId;
	}
	public String getCropName() {
		return cropName;
	}
	public void setCropName(String cropName) {
		this.cropName = cropName;
	}
	public BigDecimal getQuantity() {
		return quantity;
	}
	public void setQuantity(BigDecimal quantity) {
		this.quantity = quantity;
	}
	public String getUnit() {
		return unit;
	}
	public void setUnit(String unit) {
		this.unit = unit;
	}
	public BigDecimal getPricePerUnit() {
		return pricePerUnit;
	}
	public void setPricePerUnit(BigDecimal pricePerUnit) {
		this.pricePerUnit = pricePerUnit;
	}
	public BigDecimal getTotalAmount() {
		return totalAmount;
	}
	public void setTotalAmount(BigDecimal totalAmount) {
		this.totalAmount = totalAmount;
	}
	public String getDeliveryAddress() {
		return deliveryAddress;
	}
	public void setDeliveryAddress(String deliveryAddress) {
		this.deliveryAddress = deliveryAddress;
	}
	public OrderStatus getStatus() {
		return status;
	}
	public void setStatus(OrderStatus status) {
		this.status = status;
	}
	public LocalDateTime getCreatedAt() {
		return createdAt;
	}
	public void setCreatedAt(LocalDateTime createdAt) {
		this.createdAt = createdAt;
	}
	
	
}
