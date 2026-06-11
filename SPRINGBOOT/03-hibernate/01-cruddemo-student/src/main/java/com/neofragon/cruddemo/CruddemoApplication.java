package com.neofragon.cruddemo;

import com.neofragon.cruddemo.dao.StudentDAO;
import com.neofragon.cruddemo.entity.Student;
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
	public CommandLineRunner commandLineRunner(StudentDAO studentDAO) {
		return runner->{
			//createStudent(studentDAO);
			createMultipleStudents(studentDAO);
			//readStudent(studentDAO);
			//getAllStudent(studentDAO);
			//getStudentsByLastName(studentDAO);
			//updateStudent(studentDAO);
			//deleteStudent(studentDAO);
			//deleteAllStudents(studentDAO);

		};
	}

	private void deleteAllStudents(StudentDAO studentDAO) {
		int i = studentDAO.deleteAll();
		System.out.println("No of rows deleted:" +i);
	}

	private void deleteStudent(StudentDAO studentDAO) {
		studentDAO.delete(3);
		System.out.println("Deleting student id"+3);
		List<Student> allStudents = studentDAO.findAll();
		for(Student s: allStudents){
			System.out.println(s);
		}

	}

	private void updateStudent(StudentDAO studentDAO) {
		//retrieve student based on the id: primary key
		int studentId = 1;
		System.out.println("Getting student with id: "+ studentId);
		Student byId = studentDAO.findById(studentId);
		System.out.println(byId);

		//change first name to 'sccoby'
		System.out.println("updating student ");
		byId.setFirstName("Mekana");

		//update the student
		studentDAO.update(byId);

		//display the updated student
		System.out.println("updated obj "+ byId );


	}

	private void getStudentsByLastName(StudentDAO studentDAO) {
		List<Student> allStudents = studentDAO.findByLastName("John");
		for(Student s: allStudents){
			System.out.println(s);
		}
	}

	private void getAllStudent(StudentDAO studentDAO) {
		List<Student> allStudents = studentDAO.findAll();
		for(Student s: allStudents){
			System.out.println(s);
		}
	}

	private void readStudent(StudentDAO studentDAO) {
		Student s1 = new Student("Manu", "John","rita@gmail.com");

		//save the student object
		System.out.println("saving the student");
		studentDAO.save(s1);

		//display id of the save student
		System.out.println("saved student. generated id - "+ s1.getId());

		//reading student details
		System.out.println("student detail :"+ studentDAO.findById(s1.getId()));

	}

	private void createMultipleStudents(StudentDAO studentDAO) {
		//create multiple student
		Student s1 = new Student("Rita", "John","rita@gmail.com");
		Student s2 = new Student("Sita", "Ram","sita@gmail.com");
		Student s3 = new Student("Jeo", "Menn","jeo@gmail.com");


		//save the student objects
		System.out.println("saving the students");
		studentDAO.save(s1);
		studentDAO.save(s2);
		studentDAO.save(s3);

	}

	private void createStudent(StudentDAO studentDAO) {
		//create the student object
		Student s1 = new Student("Rita", "John","rita@gmail.com");

		//save the student object
		System.out.println("saving the student");
		studentDAO.save(s1);

		//display id of the save student
		System.out.println("saved student. generated id - "+ s1.getId());

	}

}
