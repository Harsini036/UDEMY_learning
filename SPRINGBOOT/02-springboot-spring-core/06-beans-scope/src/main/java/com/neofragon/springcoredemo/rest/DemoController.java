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
    private Coach anotherCoach;
@Autowired
    public DemoController(@Qualifier("cricketCoach") Coach theCoach, @Qualifier("cricketCoach") Coach another){
        System.out.println("In Demo Controller");
        myCoach = theCoach;
        anotherCoach = another;
    }

    //define a setter for dependency injection



    @GetMapping("/workout")
    public String getDailyWorkOut(){
        return myCoach.getDailyWorkOut();
    }

    @GetMapping("/check")
    public boolean isSame(){ return myCoach==anotherCoach;}

}
