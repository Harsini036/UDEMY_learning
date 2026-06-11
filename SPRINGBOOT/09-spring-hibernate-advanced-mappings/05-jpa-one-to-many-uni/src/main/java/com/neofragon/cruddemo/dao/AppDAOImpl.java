package com.neofragon.cruddemo.dao;

import com.neofragon.cruddemo.entity.Course;
import com.neofragon.cruddemo.entity.Instructor;
import com.neofragon.cruddemo.entity.InstructorDetail;
import com.neofragon.cruddemo.entity.Student;
import jakarta.persistence.EntityManager;
import jakarta.persistence.TypedQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Repository
public class AppDAOImpl implements AppDAO{
    //define field fro entity manager
    private EntityManager entityManager;

    //inject entity manager using constructor injection
    @Autowired
    public AppDAOImpl(EntityManager entityManager){
        this.entityManager = entityManager;
    }
    @Override
    @Transactional
    public void save(Instructor theInstructor) {
        entityManager.persist(theInstructor);
    }

    @Override
    public Instructor findInstructorById(int id) {
        return entityManager.find(Instructor.class, id);
    }

    @Override
    @Transactional
    public void deleteInstructorById(int id) {
        //retrieve the instructor
        Instructor tempInstructor = entityManager.find(Instructor.class, id);

        //get courses associated with instructor
        List<Course> courses = tempInstructor.getCourses();

        //break association of all course -> set instructor to null
        for(Course course:courses){
            course.setInstructor(null);
        }

        //delete the instructor
        entityManager.remove(tempInstructor);
    }

    @Override
    public InstructorDetail findInstructorDetailById(int id) {
        return entityManager.find(InstructorDetail.class, id);
    }

    @Override
    @Transactional
    public void deleteInstructorDetailById(int id) {
        //retrieve Instructor detail
        InstructorDetail temp = entityManager.find(InstructorDetail.class, id);

        //remove the associated object reference
        //break bi-directional link
        temp.getInstructor().setInstructorDetail(null);

        //delete instructor detail
        entityManager.remove(temp);
    }

    @Override
    public List<Course> findCoursesByInstructorId(int id) {
        //create query
        TypedQuery<Course> query = entityManager.createQuery(
                "from Course where instructor.id= :data", Course.class);
        query.setParameter("data", id);

        //execute query
        List<Course> courses = query.getResultList();
        return courses;
    }

    @Override
    public Instructor findInstructorByIdJoinFetch(int id) {
        //create query
        TypedQuery<Instructor> query = entityManager.createQuery(
                "select i from Instructor i "+
                  "JOIN FETCH i.courses "+
                  "JOIN FETCH i.instructorDetail "+
                        "where i.id = :data", Instructor.class
        );
        query.setParameter("data", id);

        //execute query
        Instructor instructor = query.getSingleResult();
        return instructor;
    }

    @Override
    @Transactional
    public void update(Instructor temp) {
        entityManager.merge(temp);

    }

    @Override
    @Transactional
    public void update(Course course) {
        entityManager.merge(course);

    }

    @Override
    public Course findCourseById(int id) {
        return entityManager.find(Course.class, id);
    }

    @Override
    @Transactional
    public void deleteCourseById(int id) {
        //retrieve course
        Course temp = entityManager.find(Course.class,id);

        //delete course
        entityManager.remove(temp);
    }

    @Override
    @Transactional
    public void save(Course course) {
        entityManager.persist(course);
    }

    @Override
    public Course findCourseAndReviewsByCourseId(int id) {
        //create query
        TypedQuery<Course> query = entityManager.createQuery(
                "select c from Course c "
                +"JOIN FETCH c.reviews "
                +"where c.id= :data", Course.class
        );
        query.setParameter("data", id);


        //execute query
        Course course = query.getSingleResult();
        return course;
    }

    @Override
    public Course findCourseAndStudentsByCourseId(int id) {

        //create query
        TypedQuery<Course> query = entityManager.createQuery(
                "select c from Course c "
                        +"JOIN FETCH c.students "
                        +"where c.id= :data", Course.class
        );
        query.setParameter("data", id);


        //execute query
        Course course = query.getSingleResult();
        return course;
    }

    @Override
    public Student findStudentAndCoursesByStudentId(int id) {
        TypedQuery<Student> query = entityManager.createQuery(
                "select s from Student s "
                        +"JOIN FETCH s.courses "
                        +"where s.id= :data", Student.class
        );
        query.setParameter("data", id);


        //execute query
        Student student = query.getSingleResult();
        return student;
    }

    @Override
    @Transactional
    public void update(Student temp) {
        entityManager.merge(temp);
    }

    @Override
    @Transactional
    public void deleteStudentById(int id) {
        //retrieve student
        Student temp = entityManager.find(Student.class, id);

        //delete the student
        entityManager.remove(temp);
    }
}
