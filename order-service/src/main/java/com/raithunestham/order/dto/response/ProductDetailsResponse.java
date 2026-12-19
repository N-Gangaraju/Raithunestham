package com.raithunestham.order.dto.response;

import java.math.BigDecimal;

public class ProductDetailsResponse {

	private Long id;
	private Long farmerAuthUserId;
	private String cropName;
	private BigDecimal pricePerUnit;
	private BigDecimal quantityAvailable;
	private String unit;
	private Long stateId;
	private Long districtId;
	private Long mandalId;
	private Long villageId;
	private boolean active;
	
	public ProductDetailsResponse() {
	    super();
	}
	public ProductDetailsResponse(Long id, Long farmerAuthUserId, String cropName, BigDecimal pricePerUnit,
			BigDecimal quantityAvailable, String unit, Long stateId, Long districtId, Long mandalId, Long villageId,
			boolean active) {
		
		this.id = id;
		this.farmerAuthUserId = farmerAuthUserId;
		this.cropName = cropName;
		this.pricePerUnit = pricePerUnit;
		this.quantityAvailable = quantityAvailable;
		this.unit = unit;
		this.stateId = stateId;
		this.districtId = districtId;
		this.mandalId = mandalId;
		this.villageId = villageId;
		this.active = active;
	}
	public Long getId() {
		return id;
	}
	public void setId(Long id) {
		this.id = id;
	}
	public Long getFarmerAuthUserId() {
		return farmerAuthUserId;
	}
	public void setFarmerAuthUserId(Long farmerAuthUserId) {
		this.farmerAuthUserId = farmerAuthUserId;
	}
	public String getCropName() {
		return cropName;
	}
	public void setCropName(String cropName) {
		this.cropName = cropName;
	}
	public BigDecimal getPricePerUnit() {
		return pricePerUnit;
	}
	public void setPricePerUnit(BigDecimal pricePerUnit) {
		this.pricePerUnit = pricePerUnit;
	}
	public BigDecimal getQuantityAvailable() {
		return quantityAvailable;
	}
	public void setQuantityAvailable(BigDecimal quantityAvailable) {
		this.quantityAvailable = quantityAvailable;
	}
	public String getUnit() {
		return unit;
	}
	public void setUnit(String unit) {
		this.unit = unit;
	}
	public Long getStateId() {
		return stateId;
	}
	public void setStateId(Long stateId) {
		this.stateId = stateId;
	}
	public Long getDistrictId() {
		return districtId;
	}
	public void setDistrictId(Long districtId) {
		this.districtId = districtId;
	}
	public Long getMandalId() {
		return mandalId;
	}
	public void setMandalId(Long mandalId) {
		this.mandalId = mandalId;
	}
	public Long getVillageId() {
		return villageId;
	}
	public void setVillageId(Long villageId) {
		this.villageId = villageId;
	}
	public boolean isActive() {
		return active;
	}
	public void setActive(boolean active) {
		this.active = active;
	}
	
	
}
