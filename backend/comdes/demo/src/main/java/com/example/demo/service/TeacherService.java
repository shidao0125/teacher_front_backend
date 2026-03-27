package com.example.demo.service;

import com.example.demo.domain.Teacher;
import com.example.demo.mapper.TeacherDao;
import com.example.demo.properties.JwtProperties;
import com.example.demo.result.Result;
import com.example.demo.util.JWTUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.ReactiveAdapterRegistry;
import org.springframework.stereotype.Service;

import java.util.Map;
import java.util.Objects;

@Service
public class TeacherService {

    private final TeacherDao teacherDao;
    private final JwtProperties jwtProperties;

    @Autowired
    private JWTUtil jwtUtil; // 注入JWT工具类
    @Autowired
    public TeacherService(TeacherDao teacherDao, JwtProperties jwtProperties) {
        this.teacherDao = teacherDao;
        this.jwtProperties = jwtProperties;
    }

    public Result<Object> login(String account,String pwd){
        Teacher teacher1=teacherDao.getTeacher(account);
        if (teacher1==null){
            return Result.error(113,"查无此人");
        }
        else if(!(Objects.equals(teacher1.getPwd(), pwd))){
            return Result.error(112,"密码错误");
        }
        teacher1.setPwd("");
        System.out.println(jwtProperties.getSecret());
        String token=jwtUtil.generateTokenByAP(
                account,
                jwtProperties.getTime(), // 确保是毫秒值，比如7200000
                jwtProperties.getSecret() // 确保密钥≥32个字符
        );
        return Result.success(teacher1,"Bearer "+token);
    }
}
