
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import EmployeeService from "../services/EmployeeService";

function ViewEmployee() {
    const [employee, setEmployee] = useState(null);
    const [error, setError] = useState("");

    const { id } = useParams();
    const navigate = useNavigate();

    useEffect(() => {
        EmployeeService.getEmployeeById(id)
            .then((response) => {
                setEmployee(response.data);
            })
            .catch(() => {
                setError("Unable to load employee details.");
            });
    }, [id]);

    if (error) {
        return (
            <div className="container mt-5">
                <p className="text-danger">{error}</p>
                <button
                    className="btn btn-secondary"
                    onClick={() => navigate("/employees")}
                >
                    Back to Employees
                </button>
            </div>
        );
    }

    if (!employee) {
        return <div className="container mt-5">Loading employee details...</div>;
    }

    return (
        <div className="container mt-5">
            <div className="card col-md-6 mx-auto">
                <div className="card-header">
                    <h3>Employee Details</h3>
                </div>

                <div className="card-body">
                    <p><strong>ID:</strong> {employee.id}</p>
                    <p><strong>First Name:</strong> {employee.firstName}</p>
                    <p><strong>Last Name:</strong> {employee.lastName}</p>
                    <p><strong>Email:</strong> {employee.email}</p>
                    <p><strong>Department:</strong> {employee.department}</p>
                    <p><strong>Designation:</strong> {employee.designation}</p>
                    <p><strong>Salary:</strong> {employee.salary}</p>

                    <button
                        className="btn btn-secondary"
                        onClick={() => navigate("/employees")}
                    >
                        Back to Employees
                    </button>
                </div>
            </div>
        </div>
    );
}

export default ViewEmployee;
