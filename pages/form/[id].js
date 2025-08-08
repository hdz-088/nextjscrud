import { useRouter } from "next/router";

// import * as Yup from "yup";
import UserForm from "../../components/UserForm";
import Navbar from "@/components/Navbar";

export default function EditUserForm() {
  const router = useRouter();
  const { id } = router.query;

  return (
    <>
      <Navbar />
      <UserForm userId={id} />
    </>
  );
}
