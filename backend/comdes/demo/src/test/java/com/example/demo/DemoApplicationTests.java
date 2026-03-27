package com.example.demo;

import com.example.demo.domain.Article;
import com.example.demo.dto.PageDTO;
import com.example.demo.service.ArticleService;
import com.example.demo.service.DataService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

@SpringBootTest
class DemoApplicationTests {

    @Autowired
    private DataService dataService;
    @Autowired
    private ArticleService articleService;
    @Test
    void contextLoads() {
//        System.out.println(dataService.getStudents(PageDTO.builder()
//                        .pageNum(1)
//                        .pageSize(10)
//                        .build()));
        System.out.println(dataService.getScoreRate());
    }

}
