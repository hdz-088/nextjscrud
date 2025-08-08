"use client";
import React from "react";
import { Snackbar as MUISnackbar, Alert } from "@mui/material";

export default function Snackbar({
  open,
  onClose,
  message,
  severity = "success",
  duration = 2000,
}) {
  return (
    <MUISnackbar
      open={open}
      autoHideDuration={duration}
      onClose={onClose}
      anchorOrigin={{ vertical: "top", horizontal: "right" }}
    >
      <Alert
        onClose={onClose}
        severity={severity}
        sx={{
          width: "100%",
          backgroundColor:
            severity === "success"
              ? "rgba(46, 125, 50, 0.9)"
              : severity === "error"
              ? "rgba(211, 47, 47, 0.9)"
              : "rgba(2, 136, 209, 0.9)",
          color: "#fff",
        }}
      >
        {message}
      </Alert>
    </MUISnackbar>
  );
}
