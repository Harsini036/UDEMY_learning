package com.luv2code.springboot.thymeleafdemo.aspect;

import com.mysql.cj.log.Log;
import org.aspectj.lang.JoinPoint;
import org.aspectj.lang.annotation.AfterReturning;
import org.aspectj.lang.annotation.Aspect;
import org.aspectj.lang.annotation.Before;
import org.aspectj.lang.annotation.Pointcut;
import org.springframework.stereotype.Component;

import java.util.logging.Logger;

@Aspect
@Component
public class DemoLoggingAspect {
    // setup logger
    private Logger myLogger = Logger.getLogger(getClass().getName());

    // setup pointcut declarations
    @Pointcut("execution(* com.luv2code.springboot.thymeleafdemo.controller.*.*(..))")
    private void forControllerPackage(){

    }

    // do the same for service and dao
    @Pointcut("execution(* com.luv2code.springboot.thymeleafdemo.service.*.*(..))")
    private void forService(){

    }
    @Pointcut("execution(* com.luv2code.springboot.thymeleafdemo.dao.*.*(..))")
    private void forDao(){

    }


    @Pointcut("forControllerPackage() || forService() || forDao()")
    private void forApp(){
    }

    @Before("forApp()")
    public void before(JoinPoint joinPoint){
        // display method we are calling
        String method = joinPoint.getSignature().toShortString();
        myLogger.info("===> in @Before method : "+method);

        // display the arguments to the method

        //get the arguments
        Object[] args = joinPoint.getArgs();

        //loop through and display args
        for (Object temp: args){
            myLogger.info("===> argument : "+temp);
        }
    }

    // add @AfterReturning advice
    @AfterReturning(
            pointcut = "forApp()",
            returning = "object"
    )
    public void afterReturning(JoinPoint joinPoint, Object object){
        // display method we are returning from
        String method = joinPoint.getSignature().toShortString();
        myLogger.info("===> in @After method : "+method);

        //display data returned
        myLogger.info("===> result : "+object);
    }
}
