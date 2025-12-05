import React, { useState } from "react";
import { Paper, Typography, Stack, Alert } from "@mui/material";
import Layout from "../components/Layout";
import BulkUploader from "../components/BulkUploader";
import api from "../services/api";

export default function BulkUpload() {
  const [message, setMessage] = useState("");

  const handleUpload = (file) => {
    const form = new FormData();
    form.append("file", file);

    api
      .post("/employees/bulk-upload", form)
      .then((res) => {
        setMessage(`Uploaded Successfully: ${res.data.insertedCount} records`);
      })
      .catch(() => setMessage("Upload Failed! Check CSV format."));
  };

  return (
    <Layout>
      <Paper sx={{ p: 4 }}>
        <Typography variant="h5" mb={2}>
          Bulk Employee Upload
        </Typography>

        <Stack spacing={2}>
          <BulkUploader onUpload={handleUpload} />
          {message && <Alert severity="info">{message}</Alert>}
        </Stack>
      </Paper>
    </Layout>
  );
}
