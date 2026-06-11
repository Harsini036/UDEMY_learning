package com.neofragon.springcoredemo.common;

import org.springframework.beans.factory.config.ConfigurableBeanFactory;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Component;

@Component
@Scope(ConfigurableBeanFactory.SCOPE_PROTOTYPE)
public class CricketCoach implements Coach{
    public CricketCoach(){
        System.out.println("In cricket constructor");
    }
    @Override
    public String getDailyWorkOut() {
        return "Daily workout for 15 mins !!! Wow hey";
    }
}
