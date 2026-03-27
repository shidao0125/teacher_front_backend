package com.example.demo.domain;

import lombok.Data;

@Data
public class ProvinceScore {
    private Long id;
    private String provinceName;
    private int averageScore;
}
