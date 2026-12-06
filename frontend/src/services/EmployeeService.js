import axios from "axios";

const EMPLOYEE_API_BASE_URL = "https://employee-management-backend-womk.onrender.com/api/employees";

class EmployeeService {

    // Get All Employees
    getAllEmployees() {
        return axios.get(EMPLOYEE_API_BASE_URL);
    }

    // Create Employee
    createEmployee(employee) {
        return axios.post(EMPLOYEE_API_BASE_URL, employee);
    }

    // Get Employee By ID
    getEmployeeById(employeeId) {
        return axios.get(EMPLOYEE_API_BASE_URL + "/" + employeeId);
    }

    // Update Employee
    updateEmployee(employeeId, employee) {
        return axios.put(EMPLOYEE_API_BASE_URL + "/" + employeeId, employee);
    }

    // Delete Employee
    deleteEmployee(employeeId) {
        return axios.delete(EMPLOYEE_API_BASE_URL + "/" + employeeId);
    }

}

const employeeService = new EmployeeService();

export default employeeService;
