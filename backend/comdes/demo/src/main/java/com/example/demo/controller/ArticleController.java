package com.example.demo.controller;

import com.example.demo.domain.Article;
import com.example.demo.result.Result;
import com.example.demo.service.ArticleService;
import org.apache.ibatis.annotations.Param;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@ResponseBody
@RequestMapping("/article")
public class ArticleController {
    @Autowired
    private ArticleService articleService;

    @GetMapping("/aa")
    public Result<List<Article>> getArticles(@Param("type") String type){
        return articleService.getArticles(type);
    }

}
