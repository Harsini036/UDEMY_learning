package com.neofragon.apodemo;

import com.neofragon.apodemo.dao.AccountDAO;
import com.neofragon.apodemo.dao.MembershipDAO;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class ApodemoApplication {

	public static void main(String[] args) {
		SpringApplication.run(ApodemoApplication.class, args);
	}

	@Bean
	public CommandLineRunner commandLineRunner(AccountDAO accountDAO, MembershipDAO membershipDAO){
		return runner ->{
			demoTheBeforeAdvice(accountDAO, membershipDAO);
		};
	}

	private void demoTheBeforeAdvice(AccountDAO accountDAO, MembershipDAO membershipDAO) {
		Account ac1 = new Account();

		// call the business method
		accountDAO.addAccount(ac1, true);
		accountDAO.doWork();
		System.out.println("Calling addAcccount again");
		membershipDAO.addSillyAccount();
		membershipDAO.goToSleep();
	}

}
