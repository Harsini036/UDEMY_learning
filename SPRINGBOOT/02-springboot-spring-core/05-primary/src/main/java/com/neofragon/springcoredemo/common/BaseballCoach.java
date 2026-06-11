package com.neofragon.springcoredemo.common;

import org.springframework.context.annotation.Lazy;
import org.springframework.context.annotation.Primary;
import org.springframework.stereotype.Component;

@Component
@Lazy
public class BaseballCoach implements Coach{

    public BaseballCoach(){
        System.out.println("In baseball constructor");
    }
    @Override
    public String getDailyWorkOut() {
        return "baseball !!! Wow hey";
    }
}
