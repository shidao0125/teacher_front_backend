package com.example.demo.domain;


import com.fasterxml.jackson.annotation.JsonFormat;
import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.relational.core.mapping.Column;
import org.springframework.data.relational.core.mapping.Table;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
public class TestResult {

    @Id
    private Long id;


    private Long userId;

    private BigDecimal somatization;


    private BigDecimal obsessiveCompulsive;


    private BigDecimal interpersonalSensitivity;

    private BigDecimal depression;

    private BigDecimal anxiety;

    private BigDecimal hostility;


    private BigDecimal phobicAnxiety;


    private BigDecimal paranoidIdeation;

    private BigDecimal psychoticism;


    private BigDecimal totalScore;


    private String answers;


    @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    private LocalDateTime createdAt;


    @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    private LocalDateTime updatedAt;



}