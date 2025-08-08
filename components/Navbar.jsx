import Link from "next/link";
import React from "react";

const Navbar = () => {
  return (
    <div className="sticky top-6 z-50">
      <nav className="flex justify-center">
        <div className="backdrop-blur-md bg-white/30 dark:bg-black/30 border border-white/40 dark:border-white/10 shadow-xl rounded-2xl px-8 py-4 w-[90%]  sm:w-[60%] flex justify-between items-center gap-6 text-md font-medium transition-colors duration-300 dark:text-white text-black">
          <div>
            <Link href={"/"}>
              <img src={"/logo.png"} width={120} />
            </Link>
          </div>
          <Link
            href="#"
            className="hover:text-blue-500 dark:hover:text-blue-400 hover:bg-white/10 px-4 py-2 rounded-md transition-all duration-300 backdrop-blur-md"
          >
            About
          </Link>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
