import React, { useEffect } from "react";
import { TextField, Button, MenuItem, Stack, Paper, Typography } from "@mui/material";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

const departments = ["HR", "IT", "Finance", "Marketing"];

export default function EmployeeForm({ isEdit = false }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const { register, setValue, handleSubmit } = useForm();

  useEffect(() => {
    if (isEdit && id) {
      api.get(`/employees/${id}`).then(({ data }) => {
        Object.keys(data).forEach((key) => setValue(key, data[key]));
      });
    }
  }, [id]);

  const onSubmit = (data) => {
    const req = isEdit
      ? api.put(`/employees/${id}`, data)
      : api.post("/employees", data);

    req.then(() => navigate("/"));
  };

  return (
    <Paper sx={{ p: 4 }}>
      <Typography variant="h5" gutterBottom>
        {isEdit ? "Edit Employee" : "Add Employee"}
      </Typography>

      <form onSubmit={handleSubmit(onSubmit)}>
        <Stack spacing={2}>
          <TextField label="Full Name" {...register("fullName")} required />
          <TextField type="email" label="Email" {...register("email")} required />
          <TextField label="Phone" {...register("phone")} required />

          <TextField select label="Department" {...register("department")} required>
            {departments.map((d) => (
              <MenuItem key={d} value={d}>
                {d}
              </MenuItem>
            ))}
          </TextField>

          <Button variant="contained" type="submit">
            {isEdit ? "Update" : "Submit"}
          </Button>
        </Stack>
      </form>
    </Paper>
  );
}
