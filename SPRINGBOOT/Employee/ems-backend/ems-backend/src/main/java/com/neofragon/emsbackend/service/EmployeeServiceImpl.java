package com.neofragon.emsbackend.service;

import com.neofragon.emsbackend.dto.EmployeeDTO;
import com.neofragon.emsbackend.entity.Employee;
import com.neofragon.emsbackend.exception.ResourceNotFoundException;
import com.neofragon.emsbackend.mapper.EmployeeMapper;
import com.neofragon.emsbackend.repository.EmployeeRepository;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@AllArgsConstructor
public class EmployeeServiceImpl implements EmployeeService{
    private EmployeeRepository employeeRepository;
    @Override
    public EmployeeDTO createEmployee(EmployeeDTO employeeDTO) {
        Employee e = EmployeeMapper.maptToEmployee(employeeDTO);
        Employee savedEmp = employeeRepository.save(e);
        return EmployeeMapper.mapToEmployeeDto(savedEmp);
    }

    @Override
    public EmployeeDTO getEmployeeById(Long id) {
        Employee e = employeeRepository.findById(id).orElseThrow(()-> new ResourceNotFoundException("Employee doesn't exist with given id"+id));
        return EmployeeMapper.mapToEmployeeDto(e);
    }

    @Override
    public List<EmployeeDTO> getAllEmployees() {
        List<Employee> employees = employeeRepository.findAll();
        return employees.stream().map((employee)->EmployeeMapper.mapToEmployeeDto(employee))
                .collect(Collectors.toList());
    }

    @Override
    public EmployeeDTO updateEmployee(Long employeeId,EmployeeDTO employeeDTO) {
        Employee employee = employeeRepository.findById(employeeId).orElseThrow(() -> new ResourceNotFoundException("Employee doesn't exist with the given id " + employeeId));
        employee.setFirstName(employeeDTO.getFirstName());
        employee.setLastName(employeeDTO.getLastName());
        employee.setEmail(employeeDTO.getEmail());
        Employee savedEmp = employeeRepository.save(employee);
        return EmployeeMapper.mapToEmployeeDto(savedEmp);
    }

    @Override
    public void deleteEmployee(Long empId) {
        Employee employee = employeeRepository.findById(empId)
                .orElseThrow(() -> new ResourceNotFoundException("Employee doesn't exist with the given id " + empId));

        employeeRepository.deleteById(empId);
    }
}
