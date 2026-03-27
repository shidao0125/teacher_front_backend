package com.example.demo.domain;

import lombok.Data;

import java.time.LocalDateTime;

@Data
public class Article {
    private Long articleId;
    private String title;
    private String description;
    private LocalDateTime published;
    private String url;
    private String articleType;
}
