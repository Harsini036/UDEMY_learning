package com.neofragon.apodemo;

import com.neofragon.apodemo.dao.AccountDAO;
import com.neofragon.apodemo.dao.MembershipDAO;
import com.neofragon.apodemo.service.TrafficFortuneService;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

import java.util.List;

@SpringBootApplication
public class ApodemoApplication {

	public static void main(String[] args) {
		SpringApplication.run(ApodemoApplication.class, args);
	}

	@Bean
	public CommandLineRunner commandLineRunner(AccountDAO accountDAO,
											   MembershipDAO membershipDAO,
											   TrafficFortuneService trafficFortuneService){
		return runner ->{
			//demoTheBeforeAdvice(accountDAO, membershipDAO);
			//demoTheAfterReturningAdvice(accountDAO);
			//demoTheAfterThrowingAdvice(accountDAO);
			//demoTheAfterAdvice(accountDAO);

			//demoTheAroundAdvice(trafficFortuneService);
			//demoTheAroundAdviceHandleException(trafficFortuneService);

			demoTheAroundAdviceRethrowException(trafficFortuneService);

		};
	}

	private void demoTheAroundAdviceRethrowException(TrafficFortuneService trafficFortuneService) {
		System.out.println("\n Main program : demoTheAroundAdviceRethrowException");
		System.out.println("Calling getFortune()");

		boolean tripWire = true;
		String data = trafficFortuneService.getFortune(tripWire);
		
		System.out.println("My fortune is "+ data);
		System.out.println("Done");
	}

	private void demoTheAroundAdviceHandleException(TrafficFortuneService trafficFortuneService) {
		System.out.println("\n Main program : demoTheAroundAdviceHandleException");
		System.out.println("Calling getFortune()");

		boolean tripWire = true;
		String data = trafficFortuneService.getFortune(tripWire);
		System.out.println("My fortune is "+ data);
		System.out.println("Done");
	}

	private void demoTheAroundAdvice(TrafficFortuneService trafficFortuneService) {
		System.out.println("\n Main program : demoTheAroundService");
		System.out.println("Calling getFortune()");
		String data = trafficFortuneService.getFortune();
		System.out.println("My fortune is "+ data);
		System.out.println("Done");
	}

	private void demoTheAfterAdvice(AccountDAO accountDAO) {
		// call method to find the accounts
		List<Account> accounts = null;
		try {
			// add a boolean flag to simulate exceptions
			boolean tripWire = false;
			accounts = accountDAO.findAccounts(tripWire);

		}
		catch (Exception e){
			System.out.println("Main program : caught exception"+e);
		}

		// display the accounts
		System.out.println("\n\nMain program for after throwing advice :");
		System.out.println("- - - - -");
		System.out.println(accounts);
	}

	private void demoTheAfterThrowingAdvice(AccountDAO accountDAO) {
		// call method to find the accounts
		List<Account> accounts = null;
		try {
			// add a boolean flag to simulate exceptions
			boolean tripWire = true;
			accounts = accountDAO.findAccounts(tripWire);

		}
		catch (Exception e){
			System.out.println("Main program : caught exception"+e);
		}

		// display the accounts
		System.out.println("\n\nMain program for after throwing advice :");
		System.out.println("- - - - -");
		System.out.println(accounts);
	}

	private void demoTheAfterReturningAdvice(AccountDAO accountDAO) {
		// call method to find the accounts
		List<Account> accounts = accountDAO.findAccounts();

		// display the accounts
		System.out.println("\n\nMain program for after returning :");
		System.out.println("- - - - -");
		System.out.println(accounts);
	}

	private void demoTheBeforeAdvice(AccountDAO accountDAO, MembershipDAO membershipDAO) {
		Account ac1 = new Account();
		ac1.setName("Neo");
		ac1.setLevel("Platinum");

		// call the business method
		accountDAO.addAccount(ac1, true);
		accountDAO.doWork();

		//call the accountdao getter/setter methods
		accountDAO.setName("foobar");
		accountDAO.setAcc_no("12345");

		String name = accountDAO.getName();
		String accno = accountDAO.getAcc_no();

		// membership dao
		membershipDAO.addSillyAccount();
		membershipDAO.goToSleep();
	}

}
