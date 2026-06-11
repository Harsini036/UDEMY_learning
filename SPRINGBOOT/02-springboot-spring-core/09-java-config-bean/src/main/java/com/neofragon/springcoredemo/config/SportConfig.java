package com.neofragon.springcoredemo.config;

import com.neofragon.springcoredemo.common.Coach;
import com.neofragon.springcoredemo.common.SwimCoach;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class SportConfig {
    @Bean("aquatic")
    public Coach swimCoach(){
        return new SwimCoach();
    }
}
