package com.neofragon.apodemo.aspect;

import org.aspectj.lang.annotation.Aspect;
import org.aspectj.lang.annotation.Before;
import org.springframework.stereotype.Component;

@Aspect
@Component
public class MyDemoLoggingAspect {
    //this is where we add all of our related advices for logging

    //lets start with an @Before advice

    //2. @Before("execution(public void com.neofragon.apodemo.dao.AccountDAO.addAccount())")
    //3. @Before("execution(public void add*())")
    @Before("execution(* com.neofragon.apodemo.dao.*.*(..))")
    //@Before("execution(* add*(Account))")
    public void beforeAddAccountAdvice(){
        System.out.println("Before addAccount() is called");
    }

}
