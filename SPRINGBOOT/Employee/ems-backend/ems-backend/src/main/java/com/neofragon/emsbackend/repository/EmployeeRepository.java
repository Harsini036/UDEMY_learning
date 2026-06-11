package com.neofragon.emsbackend.repository;

import com.neofragon.emsbackend.entity.Employee;
import org.springframework.data.jpa.repository.JpaRepository;

public interface EmployeeRepository extends JpaRepository<Employee, Long> {
    //It gets CRUD methods
}
