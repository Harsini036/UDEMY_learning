package com.neo.springboot.demo.mycoolapp.rest;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class FunRestController {

    //expose '/' that return 'hello world'
    @GetMapping("/")
    public String sayHello(){
        return "Hello springboot1";
    }

    @GetMapping("/new")
    public String sayHello1(){
        return "Hello springboot2";
    }

    //expose a new endpoint
    @GetMapping("/hi")
    public String getDailyWorkOut(){
        return "run  hard ski";
    }

    @GetMapping("hello")
    public String getHello(){
        return "Hello spring boot";
    }

    //inject properties fro: coach.name and team.name
    @Value("${coach.name}")
    private  String coachName;
    @Value("${team.name}")
    private  String teamName;

    //expose new endpoint from 'teaminfo'

    @GetMapping("teaminfo")
    public String getTeamInfo(){
        return  "coach: "+coachName+", Team name: "+ teamName;
    }



}
