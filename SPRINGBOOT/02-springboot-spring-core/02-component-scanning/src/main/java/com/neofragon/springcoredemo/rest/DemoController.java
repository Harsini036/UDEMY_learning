package com.neofragon.springcoredemo.rest;

import com.neofragon.springcoredemo.common.Coach;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class DemoController {
    //define a private field for the dependency
    private Coach myCoach;

    //define a constructor for dependency injection
    @Autowired
    public DemoController(Coach thecoach){
        myCoach = thecoach;
    }

    @GetMapping("/workout")
    public String getDailyWorkOut(){
        return myCoach.getDailyWorkOut();
    }

}
