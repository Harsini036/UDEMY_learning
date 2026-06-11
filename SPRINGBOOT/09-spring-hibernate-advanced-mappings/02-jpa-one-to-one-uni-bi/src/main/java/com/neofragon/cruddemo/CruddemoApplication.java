package com.neofragon.cruddemo;

import com.neofragon.cruddemo.dao.AppDAO;
import com.neofragon.cruddemo.entity.Instructor;
import com.neofragon.cruddemo.entity.InstructorDetail;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class CruddemoApplication {

	public static void main(String[] args) {
		SpringApplication.run(CruddemoApplication.class, args);
	}

	@Bean
	public CommandLineRunner commandLineRunner(AppDAO appDAO){
		return runner -> {
			//createInstructor(appDAO);

			//findInstructor(appDAO);

			//deleteInstructor(appDAO);

			//findInstructorDetail(appDAO);

			deleteInstructorDetail(appDAO);
		};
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
		int id=2;
		System.out.println("Deleting instructor id :"+ id);
		appDAO.deleteInstructorById(2);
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
