import { BrowserRouter, Routes, Route } from "react-router-dom";

import EmployeeList from "./components/EmployeeList";
import EmployeeForm from "./components/EmployeeForm";
import ViewEmployee from "./components/ViewEmployee";

function App() {

    return (

        <BrowserRouter>

            <Routes>

                <Route
                    path="/"
                    element={<EmployeeList />}
                />

                <Route
                    path="/employees"
                    element={<EmployeeList />}
                />

                <Route
                    path="/add-employee"
                    element={<EmployeeForm />}
                />

                <Route
                    path="/edit-employee/:id"
                    element={<EmployeeForm />}
                />

                <Route
                    path="/view-employee/:id"
                    element={<ViewEmployee />}
                />

            </Routes>

        </BrowserRouter>

    );

}

export default App;