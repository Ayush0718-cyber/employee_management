import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import EmployeeService from "../services/EmployeeService";

function EmployeeForm() {

    // Form State
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [department, setDepartment] = useState("");
    const [designation, setDesignation] = useState("");
    const [salary, setSalary] = useState("");

    // Navigation Hook
    const navigator = useNavigate();

    // Get ID from URL
    const { id } = useParams();

    // Load employee when editing
    useEffect(() => {

        if(id) {

            EmployeeService.getEmployeeById(id)
                .then((response) => {

                    setFirstName(response.data.firstName);
                    setLastName(response.data.lastName);
                    setEmail(response.data.email);
                    setDepartment(response.data.department);
                    setDesignation(response.data.designation);
                    setSalary(response.data.salary);

                })
                .catch(error => {
                    console.error(error);
                });

        }

    }, [id]);

    // Save or Update Employee
    function saveOrUpdateEmployee(e) {

        e.preventDefault();

        const employee = {

            firstName,
            lastName,
            email,
            department,
            designation,
            salary

        };

        if(id) {

            // Update Existing Employee
            EmployeeService.updateEmployee(id, employee)
                .then(() => {
                    navigator("/employees");
                })
                .catch(error => {
                    console.error(error);
                });

        } else {

            // Create New Employee
            EmployeeService.createEmployee(employee)
                .then(() => {
                    navigator("/employees");
                })
                .catch(error => {
                    console.error(error);
                });

        }

    }

    // Dynamic Page Title
    function pageTitle() {

        if(id) {
            return <h2 className="text-center">Update Employee</h2>;
        } else {
            return <h2 className="text-center">Add Employee</h2>;
        }

    }
        return (

            <div className="container">

                <br />

                <div className="row">

                    <div className="card col-md-6 offset-md-3">

                        <h2 className="text-center mt-3">
                            {pageTitle()}
                        </h2>

                        <div className="card-body">

                            <form>

                                <div className="form-group mb-2">

                                    <label className="form-label">
                                        First Name
                                    </label>

                                    <input
                                        type="text"
                                        placeholder="Enter First Name"
                                        name="firstName"
                                        className="form-control"
                                        value={firstName}
                                        onChange={(e) => setFirstName(e.target.value)}
                                    />

                                </div>

                                <div className="form-group mb-2">

                                    <label className="form-label">
                                        Last Name
                                    </label>

                                    <input
                                        type="text"
                                        placeholder="Enter Last Name"
                                        name="lastName"
                                        className="form-control"
                                        value={lastName}
                                        onChange={(e) => setLastName(e.target.value)}
                                    />

                                </div>

                                <div className="form-group mb-2">

                                    <label className="form-label">
                                        Email
                                    </label>

                                    <input
                                        type="email"
                                        placeholder="Enter Email"
                                        name="email"
                                        className="form-control"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                    />

                                </div>

                                <div className="form-group mb-2">

                                    <label className="form-label">
                                        Department
                                    </label>

                                    <input
                                        type="text"
                                        placeholder="Enter Department"
                                        name="department"
                                        className="form-control"
                                        value={department}
                                        onChange={(e) => setDepartment(e.target.value)}
                                    />

                                </div>

                                <div className="form-group mb-2">

                                    <label className="form-label">
                                        Designation
                                    </label>

                                    <input
                                        type="text"
                                        placeholder="Enter Designation"
                                        name="designation"
                                        className="form-control"
                                        value={designation}
                                        onChange={(e) => setDesignation(e.target.value)}
                                    />

                                </div>

                                <div className="form-group mb-3">

                                    <label className="form-label">
                                        Salary
                                    </label>

                                    <input
                                        type="number"
                                        placeholder="Enter Salary"
                                        name="salary"
                                        className="form-control"
                                        value={salary}
                                        onChange={(e) => setSalary(e.target.value)}
                                    />

                                </div>

                                <button
                                    type="button"
                                    className="btn btn-success"
                                    onClick={saveOrUpdateEmployee}
                                >
                                    Save
                                </button>

                                {" "}

                                <button
                                    type="button"
                                    className="btn btn-secondary"
                                    onClick={() => navigator("/employees")}
                                >
                                    Cancel
                                </button>

                            </form>

                        </div>

                    </div>

                </div>

            </div>

        );

    }

    export default EmployeeForm;