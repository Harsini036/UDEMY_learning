package com.neo.springboot.demo.mycoolapp.rest;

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

    @GetMapping("/new3")
    public String sayHello2(){
        return "Hello springboot3";
    }
    @GetMapping("/new4")
    public String sayInt(){
        return "Hi there money ohhooo";
    }

}
