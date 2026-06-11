package com.neofragon.springcoredemo.common;

import org.springframework.stereotype.Component;

@Component
public class VolleyballCoach implements Coach{
    @Override
    public String getDailyWorkOut() {
        return "Jumping volleyball!!! Wow hey";
    }
}
