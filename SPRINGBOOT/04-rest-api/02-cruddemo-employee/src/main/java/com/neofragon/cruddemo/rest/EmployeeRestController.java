package com.neofragon.cruddemo.rest;

import com.neofragon.cruddemo.dao.EmployeeDAO;
import com.neofragon.cruddemo.entity.Employee;
import com.neofragon.cruddemo.service.EmployeeService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class EmployeeRestController {
    private EmployeeService employeeService;
    public  EmployeeRestController(EmployeeService theEmployeeService){
        employeeService = theEmployeeService;
    }
    @GetMapping("/employees")
    public List<Employee> findAll(){
        return employeeService.findAll();
    }

    //get 1 employee by id
    @GetMapping("/employees/{employeeId}")
    public Employee findById(@PathVariable int employeeId){
        Employee e1 = employeeService.findById(employeeId);
        if(e1==null)
            throw  new RuntimeException("Employee id not found -"+employeeId);
        return e1;
    }

    //add mapping for POST /employees - add new employee
    @PostMapping("/employees")
    public Employee addEmployee(@RequestBody Employee theEmployee){
        //also just in case they pass an id in JSON...set id to 0
        //this is to force a save of new item..instead of update

        theEmployee.setId(0);
        Employee dbEmployee = employeeService.save(theEmployee);
        return dbEmployee;
    }

    @PutMapping("/employees")
    public  Employee updateEmployee(@RequestBody Employee theEmployee){
        Employee e1 = employeeService.save(theEmployee);
        return e1;
    }

    //add mapping for DELETE /employees/{employeeId} - delete employee
    @DeleteMapping("/employees/{employeeId}")
    public String deleteEmployee(@PathVariable int employeeId){
        Employee temp = employeeService.findById(employeeId);
        if(temp==null){
            throw new RuntimeException("Employee id not found "+ employeeId);

        }
        employeeService.deleteById(employeeId);
        return "Deleted employee id - "+ employeeId;
    }

}
