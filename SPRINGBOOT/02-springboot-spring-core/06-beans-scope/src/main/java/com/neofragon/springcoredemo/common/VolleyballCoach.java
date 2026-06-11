package com.neofragon.springcoredemo.common;

import org.springframework.context.annotation.Primary;
import org.springframework.stereotype.Component;

@Component
public class VolleyballCoach implements Coach{

    public VolleyballCoach(){
        System.out.println("In volleyball constructor");
    }
    @Override
    public String getDailyWorkOut() {
        return "Jumping volleyball!!! Wow hey";
    }
}
