import React, { useEffect, useState } from "react";
import { Button, Stack, CircularProgress } from "@mui/material";
import { useNavigate } from "react-router-dom";
import EmployeeTable from "../components/EmployeeTable";
import api from "../services/api";
import Layout from "../components/Layout";

export default function EmployeeList() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchEmployees = () => {
    api.get("/employees").then((res) => {
      setEmployees(res.data);
      setLoading(false);
    });
  };

  const deleteEmployee = (id) => {
    if (window.confirm("Are you sure to delete?")) {
      api.delete(`/employees/${id}`).then(() => fetchEmployees());
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  return (
    <Layout>
      <Stack direction="row" justifyContent="flex-end" mb={2}>
        <Button variant="contained" onClick={() => navigate("/add")}>
          Add Employee
        </Button>
      </Stack>

      {loading ? (
        <CircularProgress />
      ) : (
        <EmployeeTable
          rows={employees}
          onEdit={(id) => navigate(`/edit/${id}`)}
          onDelete={deleteEmployee}
        />
      )}
    </Layout>
  );
}
