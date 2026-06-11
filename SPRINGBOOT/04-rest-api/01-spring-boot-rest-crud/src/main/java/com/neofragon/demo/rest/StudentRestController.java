package com.neofragon.demo.rest;

import com.neofragon.demo.entity.Student;
import jakarta.annotation.PostConstruct;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("/api")
public class StudentRestController {

    private List<Student> students = new ArrayList<>();

    //define @PostConstruct to load the student data...only once when gn bean constructed
    @PostConstruct
    public void loadData(){
        Student s1 = new Student("Rita","Mohan");
        Student s2 = new Student("Sita","Rohan");
        Student s3 = new Student("Mia","John");
        students.add(s1);
        students.add(s2);
        students.add(s3);
    }

    //define endpoint fro "/students" - return a list of students
    @GetMapping("/students")
    public List<Student> getStudents(){
        return students;
    }

    //define endpoint or "/students/{studentId}" - return student at index
    @GetMapping("/students/{studentId}")
    public Student getStudent(@PathVariable int studentId){

        //check studentId against list size
        if(studentId>=students.size() || studentId<0){
            throw  new StudentNotFoundException("Student id not found "+ studentId);
        }
        return students.get(studentId);
    }



}
