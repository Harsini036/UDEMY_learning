package com.neofragon.cruddemo.dao;

import com.neofragon.cruddemo.entity.Instructor;
import com.neofragon.cruddemo.entity.InstructorDetail;

public interface AppDAO {
    void save(Instructor theInstructor);

    Instructor findInstructorById(int id);

    void deleteInstructorById(int id);

    //bi-direction
    InstructorDetail findInstructorDetailById(int id);

    void deleteInstructorDetailById(int id);
}
