package com.example.demo.controller;

import com.example.demo.result.Result;
import com.example.demo.service.TeacherService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/teacher")
public class TeacherController {
    @Autowired
    private TeacherService teacherService;
    @GetMapping("/login")
    public Result<Object> login(@RequestParam("username") String account,
                                @RequestParam("password") String psw){
        return teacherService.login(account,psw);
    }
}
