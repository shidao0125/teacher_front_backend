package com.example.demo.component;

import com.example.demo.dto.PageDTO;
import com.example.demo.result.PageResult;
import com.github.pagehelper.Page;
import com.github.pagehelper.PageHelper;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.function.BiFunction;
import java.util.function.Function;

@Component
public class PageCp<T,R>{
    public PageResult<T> pageQuery(PageDTO<R> pageDTO, BiFunction<R,String,Page<T>> dbFallback, String str){
        long total = 0;
        List<T> result = null;
        try {
            // 设置分页参数并添加count=true确保正确计数
            PageHelper.startPage(pageDTO.getPageNum(), pageDTO.getPageSize(), true);
            // 执行查询
            Page<T> page = dbFallback.apply(pageDTO.getId(),str);
            total = page.getTotal();
            // 获取结果
            result = page.getResult();
        } catch (Exception e) {
            e.printStackTrace();
            return new PageResult<>(0, null, 404);
        }
        return new PageResult<>(total, result, 201);
    }
}
