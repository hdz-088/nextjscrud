"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  TextField,
  MenuItem,
  Button,
  RadioGroup,
  FormControlLabel,
  Radio,
} from "@mui/material";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import Snackbar from "./Snackbar";
import { createUser, updateUser, getUserById } from "@/services/api";

const validationSchema = Yup.object({
  name: Yup.string().required("Required"),
  email: Yup.string().email("Invalid email").required("Required"),
  phone: Yup.string().required("Required"),
  age: Yup.number().min(0).required("Required"),
  address: Yup.string().required("Required"),
  role: Yup.string().required("Required"),
  status: Yup.string().required("Required"),
});

export default function UserForm({ userId = null }) {
  const router = useRouter();
  const [initialValues, setInitialValues] = useState({
    name: "",
    email: "",
    phone: "",
    age: "",
    address: "",
    role: "",
    status: "active",
  });
  const [snackbarOpen, setSnackbarOpen] = useState(false);

  // useEffect(() => {
  //   if (userId) {
  //     fetch(`https://68938eb7c49d24bce86b2aab.mockapi.io/users/${userId}`)
  //       .then((res) => res.json())
  //       .then((data) => setInitialValues(data));
  //   }
  // }, [userId]);

  // const handleSubmit = async (values, { resetForm }) => {
  //   const method = userId ? "PUT" : "POST";
  //   const url = userId
  //     ? `https://68938eb7c49d24bce86b2aab.mockapi.io/users/${userId}`
  //     : "https://68938eb7c49d24bce86b2aab.mockapi.io/users";

  //   await fetch(url, {
  //     method,
  //     headers: { "Content-Type": "application/json" },
  //     body: JSON.stringify(values),
  //   });

  //   setSnackbarOpen(true);

  //   if (!userId) {
  //     resetForm();
  //   } else {
  //     setTimeout(() => router.push("/"), 1500);
  //   }
  // };

  useEffect(() => {
    if (userId) {
      getUserById(userId).then((data) => setInitialValues(data));
    }
  }, [userId]);

  const handleSubmit = async (values, { resetForm }) => {
    if (userId) {
      await updateUser(userId, values);
    } else {
      await createUser(values);
      resetForm();
    }

    setSnackbarOpen(true);

    if (userId) {
      setTimeout(() => router.push("/"), 1500);
    }
  };

  return (
    <>
      <h1 className="mt-18 mb-10 text-2xl font-semibold text-white text-center">
        {userId ? "Edit User" : "New User"}
      </h1>
      <div
        style={{
          maxWidth: 600,
          margin: "auto",
          padding: "2rem",
          borderRadius: "16px",
          border: "1px solid #232323",
          background: "#0a0a0a",
          backdropFilter: "blur(10px)",
          boxShadow: "0 4px 30px rgba(0,0,0,0.5)",
          color: "white",
          marginBottom: "10px",
        }}
      >
        <Formik
          enableReinitialize
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ errors, touched, values, setFieldValue }) => (
            <Form>
              {/* Name */}
              <Field
                name="name"
                as={TextField}
                fullWidth
                label="Name"
                variant="outlined"
                margin="normal"
                InputLabelProps={{ style: { color: "#ccc" } }}
                InputProps={{
                  style: {
                    color: "#fff",
                    backgroundColor: "#0f0f0f",
                    borderRadius: "8px",
                  },
                }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    "& fieldset": {
                      borderColor: "#232323",
                    },
                    "&:hover fieldset": {
                      borderColor: "#444",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "#555",
                    },
                  },
                }}
                error={touched.name && !!errors.name}
                helperText={touched.name && errors.name}
              />

              {/* Email */}
              <Field
                name="email"
                as={TextField}
                fullWidth
                label="Email"
                variant="outlined"
                margin="normal"
                InputLabelProps={{ style: { color: "#ccc" } }}
                InputProps={{
                  style: {
                    color: "#fff",
                    backgroundColor: "#0f0f0f",
                    borderRadius: "8px",
                  },
                }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    "& fieldset": {
                      borderColor: "#232323",
                    },
                    "&:hover fieldset": {
                      borderColor: "#444",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "#555",
                    },
                  },
                }}
                error={touched.email && !!errors.email}
                helperText={touched.email && errors.email}
              />

              {/* Phone */}
              <Field
                name="phone"
                as={TextField}
                fullWidth
                label="Phone"
                type="number"
                variant="outlined"
                margin="normal"
                InputLabelProps={{ style: { color: "#ccc" } }}
                InputProps={{
                  style: {
                    color: "#fff",
                    backgroundColor: "#0f0f0f",
                    borderRadius: "8px",
                  },
                }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    "& fieldset": {
                      borderColor: "#232323",
                    },
                    "&:hover fieldset": {
                      borderColor: "#444",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "#555",
                    },
                  },
                }}
                error={touched.phone && !!errors.phone}
                helperText={touched.phone && errors.phone}
              />

              <div className="flex flex-row gap-4">
                <Field
                  name="age"
                  as={TextField}
                  fullWidth
                  type="number"
                  label="Age"
                  margin="normal"
                  InputLabelProps={{ style: { color: "#ccc" } }}
                  InputProps={{
                    style: {
                      color: "#fff",
                      backgroundColor: "#0f0f0f",
                      borderRadius: "8px",
                    },
                  }}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      "& fieldset": {
                        borderColor: "#232323",
                      },
                      "&:hover fieldset": {
                        borderColor: "#444",
                      },
                      "&.Mui-focused fieldset": {
                        borderColor: "#555",
                      },
                    },
                  }}
                  error={touched.age && !!errors.age}
                  helperText={touched.age && errors.age}
                />
                <Field
                  name="role"
                  as={TextField}
                  select
                  fullWidth
                  label="Role"
                  variant="outlined"
                  margin="normal"
                  InputLabelProps={{ style: { color: "#ccc" } }}
                  InputProps={{
                    style: {
                      color: "#fff",
                      backgroundColor: "#0f0f0f",
                      borderRadius: "8px",
                    },
                  }}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      "& fieldset": {
                        borderColor: "#232323",
                      },
                      "&:hover fieldset": {
                        borderColor: "#444",
                      },
                      "&.Mui-focused fieldset": {
                        borderColor: "#555",
                      },
                    },
                  }}
                  SelectProps={{
                    MenuProps: {
                      PaperProps: {
                        sx: {
                          bgcolor: "#0f0f0f",
                          color: "#fff",
                          border: "1px solid #232323",
                        },
                      },
                    },
                    sx: {
                      "& .MuiSelect-icon": { color: "#ccc" },
                    },
                  }}
                  error={touched.role && !!errors.role}
                  helperText={touched.role && errors.role}
                >
                  <MenuItem value="user">User</MenuItem>
                  <MenuItem value="admin">Admin</MenuItem>
                  <MenuItem value="manager">Manager</MenuItem>
                </Field>
              </div>

              <Field
                name="address"
                as={TextField}
                fullWidth
                label="Address"
                variant="outlined"
                margin="normal"
                InputLabelProps={{ style: { color: "#ccc" } }}
                InputProps={{
                  style: {
                    color: "#fff",
                    backgroundColor: "#0f0f0f",
                    borderRadius: "8px",
                  },
                }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    "& fieldset": {
                      borderColor: "#232323",
                    },
                    "&:hover fieldset": {
                      borderColor: "#444",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "#555",
                    },
                  },
                }}
                error={touched.address && !!errors.address}
                helperText={touched.address && errors.address}
              />

              <RadioGroup
                row
                name="status"
                value={values.status}
                onChange={(e) => setFieldValue("status", e.target.value)}
                sx={{ marginTop: 2 }}
              >
                <FormControlLabel
                  value="active"
                  control={<Radio />}
                  label="Active"
                />
                <FormControlLabel
                  value="inactive"
                  control={<Radio />}
                  label="Inactive"
                />
              </RadioGroup>

              <Button
                type="submit"
                variant="contained"
                fullWidth
                color="primary"
                sx={{ marginTop: 2 }}
              >
                {userId ? "Update" : "Create"}
              </Button>
            </Form>
          )}
        </Formik>

        <Snackbar
          open={snackbarOpen}
          onClose={() => setSnackbarOpen(false)}
          message={
            userId ? "User updated successfully!" : "User created successfully!"
          }
          severity="success"
        />
      </div>
    </>
  );
}
