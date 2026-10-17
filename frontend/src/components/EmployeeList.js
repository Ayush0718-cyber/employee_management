import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import EmployeeService from "../services/EmployeeService";

function EmployeeList() {

    const [employees, setEmployees] = useState([]);

    const navigator = useNavigate();

    useEffect(() => {
        getAllEmployees();
    }, []);

    function getAllEmployees() {

        EmployeeService.getAllEmployees()
            .then((response) => {
                setEmployees(response.data);
            })
            .catch((error) => {
                console.error(error);
            });

    }

    function addNewEmployee() {
        navigator("/add-employee");
    }

    function updateEmployee(id) {
        navigator(`/edit-employee/${id}`);
    }

    function viewEmployee(id) {
        navigator(`/view-employee/${id}`);
    }

    function deleteEmployee(id) {

        if(window.confirm("Are you sure you want to delete this employee?")) {

            EmployeeService.deleteEmployee(id)
                .then(() => {
                    getAllEmployees();
                })
                .catch(error => {
                    console.error(error);
                });

        }

    }

    return (

        <div className="container">

            <h2 className="text-center mt-4 mb-4">
                Employee List
            </h2>

            <button
                className="btn btn-primary mb-3"
                onClick={addNewEmployee}
            >
                Add Employee
            </button>

            <table className="table table-bordered table-striped">

                <thead>

                    <tr>

                        <th>ID</th>
                        <th>First Name</th>
                        <th>Last Name</th>
                        <th>Email</th>
                        <th>Department</th>
                        <th>Designation</th>
                        <th>Salary</th>
                        <th>Actions</th>

                    </tr>

                </thead>

                <tbody>

                {
                    employees.map(employee =>

                        <tr key={employee.id}>

                            <td>{employee.id}</td>
                            <td>{employee.firstName}</td>
                            <td>{employee.lastName}</td>
                            <td>{employee.email}</td>
                            <td>{employee.department}</td>
                            <td>{employee.designation}</td>
                            <td>{employee.salary}</td>

                            <td>

                                <button
                                    className="btn btn-info"
                                    onClick={() => viewEmployee(employee.id)}
                                >
                                    View
                                </button>

                                {" "}

                                <button
                                    className="btn btn-warning"
                                    onClick={() => updateEmployee(employee.id)}
                                >
                                    Edit
                                </button>

                                {" "}

                                <button
                                    className="btn btn-danger"
                                    onClick={() => deleteEmployee(employee.id)}
                                >
                                    Delete
                                </button>

                            </td>

                        </tr>

                    )
                }

                </tbody>

            </table>

        </div>

    );

}

export default EmployeeList;