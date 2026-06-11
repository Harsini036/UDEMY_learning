package com.neofragon.cruddemo;

import com.neofragon.cruddemo.dao.AppDAO;
import com.neofragon.cruddemo.entity.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

import java.util.List;

@SpringBootApplication
public class CruddemoApplication {

	public static void main(String[] args) {
		SpringApplication.run(CruddemoApplication.class, args);
	}

	@Bean
	public CommandLineRunner commandLineRunner(AppDAO appDAO){
		return runner -> {

			//createCourseAndStudents(appDAO);
			//findCourseAndStudents(appDAO);
			//findStudentAndCourses(appDAO);
			//addMoreCoursesForStudent(appDAO);
			//deleteCourse(appDAO);
			deleteStudent(appDAO);
		};
	}

	private void deleteStudent(AppDAO appDAO) {
		int id = 1;
		System.out.println("Deleting student "+ id);
		appDAO.deleteStudentById(id);
		System.out.println("Done");
	}

	private void addMoreCoursesForStudent(AppDAO appDAO) {
		int id = 2;
		Student temp = appDAO.findStudentAndCoursesByStudentId(id);

		// create a course
		Course temp1 = new Course("Python course");
		Course temp2 = new Course("Gen ai");

		// add courses to student
		temp.addCourse(temp1);
		temp.addCourse(temp2);

		appDAO.update(temp);
	}

	private void findStudentAndCourses(AppDAO appDAO) {
		int id = 2;
		Student temp = appDAO.findStudentAndCoursesByStudentId(id);
		System.out.println("Student : "+ temp);
		System.out.println("Courses : "+temp.getCourses());
	}

	private void findCourseAndStudents(AppDAO appDAO) {
		int id = 10;
		Course temp = appDAO.findCourseAndStudentsByCourseId(id);
		System.out.println("Found course : "+temp);
		System.out.println("Associated course : "+ temp.getStudents());
	}

	private void createCourseAndStudents(AppDAO appDAO) {
		// create a course
		Course course = new Course("Java course");

		// create the students
		Student temp1 = new Student("Rita","john","rita@gmail.com");
		Student temp2 = new Student("sita","ben","sita@gmail.com");

		//add students to course
		course.addStudent(temp1);
		course.addStudent(temp2);


		//save the course and associated students
		System.out.println("Course saved : "+ course);
		System.out.println("Associated student : "+ course.getStudents());

		appDAO.save(course);
		System.out.println("Done");
	}

	private void deleteCourseAndReviews(AppDAO appDAO) {
		int id = 10;
		System.out.println("Deleting course "+ id);
		appDAO.deleteCourseById(id);
		System.out.println("Done");
	}

	private void retrieveCourseAndReviews(AppDAO appDAO) {
		// get the course and reviews
		int id = 10;
		Course temp = appDAO.findCourseAndReviewsByCourseId(id);

		//print the course
		System.out.println(temp);

		//print the review
		System.out.println(temp.getReviews());
	}

	private void createCourseAndReviews(AppDAO appDAO) {
		//create course
		Course course = new Course("Course1");

		//add some reviews
		course.addReview(new Review("Great course!"));
		course.addReview(new Review("Nice course!"));

		//save the course
		appDAO.save(course);
	}

	private void deleteCourse(AppDAO appDAO) {
		int id = 10;
		System.out.println("Deleting course "+ id);
		appDAO.deleteCourseById(id);
		System.out.println("Done");
	}

	private void updateCourse(AppDAO appDAO) {
		int id = 10;

		//find course
		Course course = appDAO.findCourseById(id);

		course.setTitle("New title");

		//update course
		appDAO.update(course);
		System.out.println("Done");

	}

	private void updateInstructor(AppDAO appDAO) {
		int id = 1;
		System.out.println("Finding instructor id: "+ id);
		Instructor temp = appDAO.findInstructorById(id);

		// update the instructor
		System.out.println("Update instructor id: "+ id);
		temp.setLastName("Nicolas");

		appDAO.update(temp);
		System.out.println("Done");
	}

	private void findInstructorWithCoursesJoinFetch(AppDAO appDAO) {
		int id=1;
		System.out.println("Finding instructor id : "+ id);

		Instructor temp = appDAO.findInstructorByIdJoinFetch(id);

		System.out.println("Temp Instructor : "+ temp);
		System.out.println("The associated courses : "+ temp.getCourses());
		System.out.println("Done");
	}

	private void findCoursesForInstructor(AppDAO appDAO) {
		int id=1;
		System.out.println("Finding instructor id : "+ id);

		Instructor temp = appDAO.findInstructorById(id);

		System.out.println("Temp Instructor : "+ temp);

		// find courses using new method
		System.out.println("Finding courses for instructor id: "+ id);
		List<Course> courses = appDAO.findCoursesByInstructorId(id);
		//associate the objects
		temp.setCourses(courses);
		System.out.println("the associated courses: "+ temp.getCourses());
		System.out.println("Done");
	}

	private void findInstructorWithCourses(AppDAO appDAO) {
		int id=1;
		System.out.println("Finding instructor id : "+ id);

		Instructor temp = appDAO.findInstructorById(id);

		System.out.println("Temp Instructor : "+ temp);
		System.out.println("The associated courses : "+ temp.getCourses());
		System.out.println("Done");
	}

	private void createInstructorWithCourses(AppDAO appDAO) {
		//create instructor
		Instructor temp_Instructor = new Instructor("Susan","Public","susan@gmail.com");

		//create Instructor details
		InstructorDetail temp_instructor_detail= new InstructorDetail("https://www.luv2code.com/youtube",
				"Badminton!");


		//associate the objects
		temp_Instructor.setInstructorDetail(temp_instructor_detail);

		//create some courses
		Course course1 = new Course("Air Guitar");
		Course course2 = new Course("Badminton");

		//add courses to instructor
		temp_Instructor.add(course1);
		temp_Instructor.add(course2);

		//save the instructor
		//because of Cascade.PERSIST courses will also be added to its table

		System.out.println("Saving instructor : "+ temp_Instructor);
		System.out.println("The courses : "+ temp_Instructor.getCourses());
		appDAO.save(temp_Instructor);

		System.out.println("Done !");

	}

	private void deleteInstructorDetail(AppDAO appDAO) {
		int id=3;
		System.out.println("Deleting instructor detail id : "+id);
		appDAO.deleteInstructorDetailById(id);
		System.out.println("Done");
	}

	private void findInstructorDetail(AppDAO appDAO) {
		int id=1;
		System.out.println("Finding instructorDetail id : "+id);
		InstructorDetail instructorDetail = appDAO.findInstructorDetailById(id);
		System.out.println(instructorDetail);
		System.out.println("The associate instructor detail : "+ instructorDetail.getInstructor());
	}

	private void deleteInstructor(AppDAO appDAO) {
		int id=1;
		System.out.println("Deleting instructor id :"+ id);
		appDAO.deleteInstructorById(id);
		System.out.println("Done");
	}

	private void findInstructor(AppDAO appDAO) {
		int id=2;
		System.out.println("Finding instructor id : "+id);
		Instructor instructorById = appDAO.findInstructorById(id);
		System.out.println(instructorById);
		System.out.println("The associate instructor detail : "+ instructorById.getInstructorDetail());
	}

	private void createInstructor(AppDAO appDAO) {
		//create Instructor
		Instructor temp_Instructor = new Instructor("Chad","Darby","darby@gmail.com");

		//create Instructor details
		InstructorDetail temp_instructor_detail= new InstructorDetail("https://www.luv2code.com/youtube",
				"Luv2 vode!");


		Instructor temp_Instructor1 = new Instructor("Madhu","Patel","madhu@gmail.com");

		//create Instructor details
		InstructorDetail temp_instructor_detail1= new InstructorDetail("https://www.luv2code.com/youtube",
				"Guitar!");


		//associate the objects
		temp_Instructor.setInstructorDetail(temp_instructor_detail);
		temp_Instructor1.setInstructorDetail(temp_instructor_detail1);
		//save the instructor


		//will also save the details obj
		//because of CascadeType.ALL
		System.out.println("Saving instructor"+temp_Instructor);
		appDAO.save(temp_Instructor);
		appDAO.save(temp_Instructor1);
		System.out.println("saved instructor details"+ temp_instructor_detail);
	}

}
