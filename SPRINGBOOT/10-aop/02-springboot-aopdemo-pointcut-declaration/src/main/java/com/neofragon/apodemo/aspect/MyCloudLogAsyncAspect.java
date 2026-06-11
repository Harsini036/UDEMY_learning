package com.neofragon.apodemo.aspect;

import org.aspectj.lang.annotation.Aspect;
import org.aspectj.lang.annotation.Before;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;

@Aspect
@Component
@Order(1)
public class MyCloudLogAsyncAspect {
    @Before("com.neofragon.apodemo.aspect.NeoAopExpressions.forDaoNotGetterSetter()")
    public void logToCloud(){
        System.out.println("Before cloud() is called");
    }
}
