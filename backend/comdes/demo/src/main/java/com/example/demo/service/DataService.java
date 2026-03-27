package com.example.demo.service;

import com.example.demo.component.PageCp;
import com.example.demo.domain.GradeScore;
import com.example.demo.domain.ProvinceScore;
import com.example.demo.domain.Student;
import com.example.demo.domain.TestResult;
import com.example.demo.dto.PageDTO;
import com.example.demo.dto.ScoreNumDTO;
import com.example.demo.mapper.DataDao;
import com.example.demo.result.PageResult;
import com.example.demo.result.Result;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class DataService {
    private final PageCp<Student,Object> pageCp;
    private final DataDao dataDao;

    @Autowired
    public DataService(PageCp<Student, Object> pageCp, DataDao dataDao) {
        this.pageCp = pageCp;
        this.dataDao = dataDao;
    }

    public PageResult<Student> getStudents(PageDTO<Object> pageDTO,String str){
        return pageCp.pageQuery(pageDTO,dataDao::getStudents,str);
    }

    public Result<List<ProvinceScore>> getProvinceScore(){
        return Result.success(dataDao.getProvinceScore());
    }

    public Result<List<GradeScore>> getGradeScore(){
        return Result.success(dataDao.getGradeScore());
    }
    public Result<ScoreNumDTO> getScoreRate(){
        return Result.success(dataDao.getScoreRate());
    }

    public Result<List<TestResult>> getScore() {
        return Result.success(dataDao.getScoreById());
    }

    public Result<Student> getStudentDetail(Integer id) {
        return Result.success(dataDao.getStudentByid(id));
    }
}
