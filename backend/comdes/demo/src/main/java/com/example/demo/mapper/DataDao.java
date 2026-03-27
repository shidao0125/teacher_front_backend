package com.example.demo.mapper;

import com.example.demo.domain.GradeScore;
import com.example.demo.domain.ProvinceScore;
import com.example.demo.domain.Student;
import com.example.demo.domain.TestResult;
import com.example.demo.dto.ScoreNumDTO;
import com.github.pagehelper.Page;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;

@Mapper
public interface DataDao {
    Page<Student> getStudents(Object id,String str);
    List<ProvinceScore> getProvinceScore();
    List<GradeScore> getGradeScore();
    ScoreNumDTO getScoreRate();

    List<TestResult> getScoreById();

    Student getStudentByid(Integer id);
}
