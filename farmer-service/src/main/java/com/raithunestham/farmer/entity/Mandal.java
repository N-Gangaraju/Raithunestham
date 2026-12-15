package com.raithunestham.farmer.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "mandals")
public class Mandal {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true, nullable = false)
    private Integer lgdCode;

    @Column(nullable = false)
    private String mandalName;

    @ManyToOne
    @JoinColumn(name = "district_id", nullable = false)
    private District district;

    public Mandal() {
    }

	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}

	public Integer getLgdCode() {
		return lgdCode;
	}

	public void setLgdCode(Integer lgdCode) {
		this.lgdCode = lgdCode;
	}

	public String getMandalName() {
		return mandalName;
	}

	public void setMandalName(String mandalName) {
		this.mandalName = mandalName;
	}

	public District getDistrict() {
		return district;
	}

	public void setDistrict(District district) {
		this.district = district;
	}

    
}