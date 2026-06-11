package com.neofragon.springcoredemo.common;

import org.springframework.stereotype.Component;

@Component
public class CricketCoach implements Coach{
    @Override
    public String getDailyWorkOut() {
        return "Daily workout for 15 mins !!! Wow hey";
    }
}
