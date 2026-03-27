package com.example.demo.mapper;

import com.example.demo.domain.Teacher;
import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface TeacherDao {
    Teacher getTeacher(String account);
}
