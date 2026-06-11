package com.neofragon.apodemo.aspect;

import org.aspectj.lang.annotation.Aspect;
import org.aspectj.lang.annotation.Pointcut;

@Aspect
public class NeoAopExpressions {
    @Pointcut("execution(* com.neofragon.apodemo.dao.*.*(..))")
    public void forDaoPackage() {}

    //create a pointcut for getter methods
    @Pointcut("execution(* com.neofragon.apodemo.dao.*.get*(..))")
    public void forGetter() {}

    //create a pointcut for setter methods
    @Pointcut("execution(* com.neofragon.apodemo.dao.*.set*(..))")
    public void forSetter() {}

    // exclude both getters and setters
    @Pointcut("forDaoPackage() && !(forGetter() || forSetter())")
    public void forDaoNotGetterSetter(){}
}
