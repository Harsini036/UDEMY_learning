package com.neofragon.springcoredemo.common;

import jakarta.annotation.PostConstruct;
import jakarta.annotation.PreDestroy;
import org.springframework.beans.factory.config.ConfigurableBeanFactory;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Component;

@Component
public class CricketCoach implements Coach{
    public CricketCoach(){
        System.out.println("In cricket constructor");
    }

    //define out init method
    @PostConstruct
    public void myConstruct(){
        System.out.println("My init method");
    }

    //define out destroy method
    @PreDestroy
    public void myDestruct(){
        System.out.println("My destruct method");
    }
    @Override
    public String getDailyWorkOut() {
        return "Daily workout for 15 mins !!! Wow hey";
    }
}
