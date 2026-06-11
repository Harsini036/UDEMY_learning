package com.neofragon.springcoredemo.rest;

import com.neofragon.springcoredemo.common.Coach;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class DemoController {
    //define a private field for the dependency
    private Coach myCoach;
@Autowired
    public DemoController(@Qualifier("cricketCoach") Coach theCoach){
        System.out.println("In Demo Controller");
        myCoach = theCoach;
    }

    //define a setter for dependency injection



    @GetMapping("/workout")
    public String getDailyWorkOut(){
        return myCoach.getDailyWorkOut();
    }

}
