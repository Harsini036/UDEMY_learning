import { useEffect } from "react";
import { useState } from "react";
import { EmployeeList, deleteEmployee } from "../services/EmployeeService";
import { useNavigate } from "react-router-dom";

const data = [
  {
    id: 1,
    firstName: "Rita",
    lastName: "Mohan",
    email: "rita@gmail.com",
  },
  {
    id: 2,
    firstName: "Sita",
    lastName: "Rohan",
    email: "sita@gmail.com",
  },
  {
    id: 1,
    firstName: "Nita",
    lastName: "lohan",
    email: "nita@gmail.com",
  },
];

function ListEmployee() {
  const [employeeList, setEmployeeList] = useState([]);
  const navigate = useNavigate();

  useEffect(function () {
    getAllEmployees();
  }, []);

  function getAllEmployees() {
    EmployeeList()
      .then((res) => {
        setEmployeeList(res.data);
      })
      .catch((err) => {
        console.error(err);
      });
  }

  function addNewEmployee() {
    navigate("/add-employee");
  }

  function updateEmployee(id) {
    navigate(`/edit-employee/${id}`);
  }

  function handleDeleteEmployee(id) {
    deleteEmployee(id)
      .then((res) => getAllEmployees())
      .catch((err) => console.error(err));
    navigate("/employees");
  }

  return (
    <div className="container">
      <h2 className="text-center mt-10">List of Employees</h2>
      <button className="btn btn-primary mb-4" onClick={addNewEmployee}>
        Add employee
      </button>
      <table className="table table-striped table-bordered">
        <thead>
          <tr>
            <th>Employee Id</th>
            <th>Employee First name</th>
            <th>Employee Last name</th>
            <th>Employee Email Id</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {employeeList.map((employeeRow) => (
            <tr key={employeeRow.id}>
              <td>{employeeRow.id}</td>
              <td>{employeeRow.firstName}</td>
              <td>{employeeRow.lastName}</td>
              <td>{employeeRow.email}</td>
              <td>
                <button
                  className="btn btn-primary"
                  onClick={() => updateEmployee(employeeRow.id)}
                >
                  Update
                </button>
                {"   "}
                <button
                  className="btn btn-danger"
                  onClick={() => handleDeleteEmployee(employeeRow.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ListEmployee;
