package com.neofragon.springcoredemo.common;

import org.springframework.stereotype.Component;

@Component
public class CricketCoach implements Coach{
    public CricketCoach(){
        System.out.println("In cricket constructor");
    }
    @Override
    public String getDailyWorkOut() {
        return "Daily workout for 15 mins !!! Wow hey";
    }
}
