package com.neofragon.apodemo.aspect;

import com.neofragon.apodemo.Account;
import org.aspectj.lang.JoinPoint;
import org.aspectj.lang.ProceedingJoinPoint;
import org.aspectj.lang.annotation.*;
import org.aspectj.lang.reflect.MethodSignature;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;

import java.util.List;

@Aspect
@Component
@Order(3)
public class MyDemoLoggingAspect {
    //this is where we add all of our related advices for logging

    //lets start with an @Before advice

    //2. @Before("execution(public void com.neofragon.apodemo.dao.AccountDAO.addAccount())")
    //3. @Before("execution(public void add*())")

    @AfterThrowing(
            pointcut = "execution(* com.neofragon.apodemo.dao.AccountDAO.findAccounts(..))",
            throwing = "theExc"
    )
    public  void afterThrowingFindAccountsAdvice(JoinPoint joinPoint, Throwable theExc){
        //print out which method we are advising on
        // print out which method we are advising on
        String method = joinPoint.getSignature().toShortString();
        System.out.println("\n=====>> executing @afterThrowing  on method: "+ method);

        //log the exception
        System.out.println("\n=====>> executing exception :  "+ theExc);

    }

    @Before("com.neofragon.apodemo.aspect.NeoAopExpressions.forDaoNotGetterSetter()")
    //@Before("execution(* add*(Account))")
    public void beforeAddAccountAdvice(JoinPoint joinPoint){
        System.out.println("Before addAccount() is called");

        //display method signature
        MethodSignature methodSignature = (MethodSignature)  joinPoint.getSignature();
        System.out.println("Method: "+ methodSignature);

        //display method arguments

        // get args
        Object args[] = joinPoint.getArgs();

        //loop through args
        for (Object temp: args){
            System.out.println(temp);

            if(temp instanceof Account){

                // downcast and print account specific stuff
                Account account = (Account) temp;
                System.out.println("Account name: "+account.getName());
                System.out.println("Account level: "+account.getLevel());

            }
        }

    }


    // add a new advice of @AfterReturning on the findAccount
    @AfterReturning(
            pointcut = "execution(* com.neofragon.apodemo.dao.AccountDAO.findAccounts(..))",
            returning = "result"
    )
    public  void afterReturningFindAccountAdvice(JoinPoint joinPoint, List<Account> result){

        // print out which method we are advising on
        String method = joinPoint.getSignature().toShortString();
        System.out.println("\n=====>> executing @afterreturning  on method: "+ method);

        //print out the results of the method call

        System.out.println("\n=====>> result is : "+ result);
        Account temp = result.get(0);
        temp.setName("Menon");

    }

    @After("execution(* com.neofragon.apodemo.dao.AccountDAO.findAccounts(..))")
    public void afterFinallyFindAccountsAdvice(JoinPoint joinPoint){
        // print out which method we are advising on
        String method = joinPoint.getSignature().toShortString();
        System.out.println("\n=====>> executing @After on method: "+ method);
    }

    @Around("execution(* com.neofragon.apodemo.service.*.getFortune(..))")
    public Object aroundGetFortune(ProceedingJoinPoint proceedingJoinPoint)throws Throwable
    {
        //print out method we are advising on
        String method = proceedingJoinPoint.getSignature().toShortString();
        System.out.println("\n=====>> executing @Around on method: "+ method);

        //get begin timestamp
        long begin = System.currentTimeMillis();

        //no lets execute the method
        Object result = null;
        try {
            proceedingJoinPoint.proceed();
        }catch (Exception e){
            // log the exception
            System.out.println(e.getMessage());
//
//            //give user a custom message
//            result = "Major accident! But no worries, private aop copter is on the way";
            throw e;
        }

        //get end timestamp
        long end = System.currentTimeMillis();

        //compute duration and time delay
        long duration = end - begin;
        System.out.println("\n ====> Duration "+ duration/1000.00 +
                " seconds");
        return result;
    }


}
