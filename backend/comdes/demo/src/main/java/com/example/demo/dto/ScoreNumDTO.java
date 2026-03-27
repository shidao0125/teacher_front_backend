package com.example.demo.dto;

import lombok.Data;

@Data
public class ScoreNumDTO {
    private int offline;
    private int normal;
    private int warning;
    private int moderate;
    private int error;
}
