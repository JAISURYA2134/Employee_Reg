import React from "react";
import { Routes, Route } from "react-router-dom";
import EmployeeList from "./pages/EmployeeList";
import AddEmployee from "./pages/AddEmployee";
import EditEmployee from "./pages/EditEmployee";
import BulkUpload from "./pages/BulkUpload";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<EmployeeList />} />
      <Route path="/add" element={<AddEmployee />} />
      <Route path="/edit/:id" element={<EditEmployee />} />
      <Route path="/bulk" element={<BulkUpload />} />
    </Routes>
  );
}
