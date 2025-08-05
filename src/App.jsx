import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./components/Login";
import Connect from "./components/Connect";
import Employee from "./components/Employee";
import Project from "./components/Project";
import EmployeeAssignment from "./components/EmployeeAssignment";
import AccessDenied from "./components/AccessDenied";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" />} />
      <Route path="/login" element={<Login />} />
      <Route path="/connect" element={<Connect />} />
      <Route path="/employees" element={<Employee />} />
      <Route path="/projects" element={<Project />} />
      <Route path="/assignments" element={<EmployeeAssignment />} />
      <Route path="/access-denied" element={<AccessDenied />} />
    </Routes>
  );
}

export default App;
