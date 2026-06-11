package com.neofragon.thymeleafdemo.controller;

import jakarta.servlet.http.HttpServletRequest;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;

@Controller
public class HelloworldController {
    //new controller method to show show initial form

    @GetMapping("/get-form")
    public String showForm(){
        return "hello-form";
    }

    //need a controller method to process data from form and show the results
    @RequestMapping("/process-form")
    public String processForm(){

        return "helloworld";
    }

    //need a controller method to read form data and
    //add data to the model
    @RequestMapping("/process-form1")
    public String processFormModel(HttpServletRequest req, Model model){
        String name = req.getParameter("studentName");
        name = name.toUpperCase();
        name = "Heelloooo "+ name;
        model.addAttribute("message",name);
        return "helloworld";
    }


    @PostMapping("/process-form2")
    public String processFormModel_using_requestparam(@RequestParam("studentName") String name, Model model){
        name = name.toUpperCase();
        name = "Heelloooo hey yoooo"+ name;
        model.addAttribute("message",name);
        return "helloworld";
    }


}
