package com.example.demo.controller;

import com.example.demo.domain.GradeScore;
import com.example.demo.domain.ProvinceScore;
import com.example.demo.domain.Student;
import com.example.demo.domain.TestResult;
import com.example.demo.dto.PageDTO;
import com.example.demo.dto.ScoreNumDTO;
import com.example.demo.result.PageResult;
import com.example.demo.result.Result;
import com.example.demo.service.DataService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@ResponseBody
@RequestMapping("/data")
public class DataController {

    private final DataService dataService;

    @Autowired
    public DataController(DataService dataService) {
        this.dataService = dataService;
    }

    @PostMapping("/student")
    public PageResult<Student> getStudents(@RequestBody PageDTO<Object> pageDTO,
                                           @RequestParam("str") String str){
        str='%'+str+'%';
        System.out.println("str:"+str);
        return dataService.getStudents(pageDTO,str);
    }
    @GetMapping("/st_detail/{id}")
    public Result<Student> getStudentDetail(@PathVariable("id") Integer id){
        System.out.println("id:"+id);
        return dataService.getStudentDetail(id);
    }

    @GetMapping("/province")
    public Result<List<ProvinceScore>> getProvinceScore(){
        return dataService.getProvinceScore();
    }

    @GetMapping("/grade")
    public Result<List<GradeScore>> getGradeScore(){
        return dataService.getGradeScore();
    }

    @GetMapping("/rate")
    public Result<ScoreNumDTO> getScoreRate(){
        return dataService.getScoreRate();
    }

    @GetMapping("/score")
    public Result<List<TestResult>> getScoreById(Integer id){
        return dataService.getScore();
    }

}
