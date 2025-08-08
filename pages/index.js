// TODO: HOME PAGE WITH LISTING

import UserTable from "@/components/UserTable";
import Link from "next/link";
import AddBoxTwoToneIcon from "@mui/icons-material/AddBoxTwoTone";
import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <div>
      <Navbar />
      <div className="flex flex-col items-center justify-center h-100">
        <h1 className="mt-10 font-bold text-4xl sm:text-6xl conic-gradient-text dark:dark">
          NextJs CRUD
        </h1>
        <p className="text-black/50 mt-2 dark:text-white/50 text-xs sm:text-base">
          Simple CRUD app with MUI DataGrid table using MockAPI
        </p>
        <div className="font-semibold text-lg mt-20 hover:bg-white/10 px-4 py-2 rounded-md transition-all duration-300 backdrop-blur-md hover:text-[#e8afcc] cursor-pointer">
          <Link href={"/form"}>
            <AddBoxTwoToneIcon className="conic-gradient-text" /> New Entry
          </Link>
        </div>
      </div>
      <div className="flex flex-col items-center justify-center">
        <UserTable />
      </div>
    </div>
  );
}
