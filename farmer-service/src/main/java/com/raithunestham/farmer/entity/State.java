package com.raithunestham.farmer.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "states")
public class State {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String stateName;
    
    @Column(unique = true, nullable = false)
    private Integer lgdCode;

    public State() {
    }

    public State(String stateName) {
        this.stateName = stateName;
    }
    

	public Long getId() {
        return id;
    }

    public String getStateName() {
        return stateName;
    }

    public void setStateName(String stateName) {
        this.stateName = stateName;
    }
    public Integer getLgdCode() {
		return lgdCode;
	}

	public void setLgdCode(Integer lgdCode) {
		this.lgdCode = lgdCode;
	}
}