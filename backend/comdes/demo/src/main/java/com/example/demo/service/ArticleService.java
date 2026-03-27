package com.example.demo.service;

import com.example.demo.domain.Article;
import com.example.demo.mapper.ArticleDao;
import com.example.demo.result.Result;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ArticleService {
    @Autowired
    private ArticleDao articleDao;
    public Result<List<Article>> getArticles(String type){
        return Result.success(articleDao.getArticles(type));
    }
}
