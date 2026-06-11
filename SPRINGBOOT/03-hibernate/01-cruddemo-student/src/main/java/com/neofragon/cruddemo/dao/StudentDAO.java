package com.neofragon.cruddemo.dao;

import com.neofragon.cruddemo.entity.Student;

import java.util.List;

public interface StudentDAO {
    void save(Student theStudent);
     Student findById(Integer id);

     //query
    List<Student> findAll();

    List<Student> findByLastName(String theLastName);

    //update
    void update(Student theStudent);

    //delete
    void delete(Integer id);

    int deleteAll();
}
