package com.example.demo.domain;

import lombok.Data;

import java.util.List;

@Data
public class Student {
    private Long studentId;
    private String name;
    private int sex;
    private String address;
    private String phone;
    private String className;
    private int sdsScore;
    private List<String> tags;
    private Long classId;
}
