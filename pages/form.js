"use client";
import { useRouter } from "next/navigation";

import * as Yup from "yup";
import Navbar from "@/components/Navbar";
import UserForm from "../components/UserForm";

const validationSchema = Yup.object({
  name: Yup.string().required("Required"),
  email: Yup.string().email("Invalid email").required("Required"),
  phone: Yup.string().required("Required"),
  age: Yup.number().min(0).required("Required"),
  role: Yup.string().required("Required"),
  status: Yup.string().required("Required"),
});

export default function NewUserForm() {
  const router = useRouter();

  // const initialValues = {
  //   name: "",
  //   email: "",
  //   phone: "",
  //   age: "",
  //   role: "",
  //   status: "active",
  // };

  // const handleSubmit = async (values, { resetForm }) => {
  //   await fetch("https://68938eb7c49d24bce86b2aab.mockapi.io/users", {
  //     method: "POST",
  //     headers: { "Content-Type": "application/json" },
  //     body: JSON.stringify(values),
  //   });

  //   resetForm();
  //   router.push("/");
  // };

  return (
    <>
      <Navbar />
      <UserForm />
    </>
  );
}
