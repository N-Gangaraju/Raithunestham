package com.raithunestham.farmer.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "villages")
public class Village {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true, nullable = false)
    private Integer lgdCode;

    @Column(nullable = false)
    private String villageName;

    @ManyToOne
    @JoinColumn(name = "mandal_id", nullable = false)
    private Mandal mandal;

    public Village() {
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

	public String getVillageName() {
		return villageName;
	}

	public void setVillageName(String villageName) {
		this.villageName = villageName;
	}

	public Mandal getMandal() {
		return mandal;
	}

	public void setMandal(Mandal mandal) {
		this.mandal = mandal;
	}

    
}