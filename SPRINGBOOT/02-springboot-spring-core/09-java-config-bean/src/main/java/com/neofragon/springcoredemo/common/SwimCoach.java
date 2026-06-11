package com.neofragon.springcoredemo.common;

import org.springframework.context.annotation.Configuration;


public class SwimCoach implements  Coach{
    public SwimCoach(){
        System.out.println("In swimcoach");
    }

    @Override
    public String getDailyWorkOut() {
        return "Swim coach says 1000 meters as a warm up";
    }
}
