import React from "react";
import { Button } from "@mui/material";

export default function BulkUploader({ onUpload }) {
  const handleFile = (e) => {
    const file = e.target.files[0];
    if (file) onUpload(file);
  };

  return (
    <Button variant="contained" component="label">
      Choose CSV File
      <input type="file" hidden accept=".csv" onChange={handleFile} />
    </Button>
  );
}
