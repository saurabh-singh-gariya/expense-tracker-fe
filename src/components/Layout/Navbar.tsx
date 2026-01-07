import React, { useState } from "react";
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi";
import SideMenu from "./SideMenu";
import ThemeToggle from "../ThemeToggle";

interface NavbarProps {
  activeMenu: string;
}

const Navbar = ({ activeMenu }: NavbarProps) => {
  const [openSideMenu, setOpenSideMenu] = useState(false);
  return (
    <div className="flex items-center justify-between gap-5 border-b border-gray-200/50 dark:border-gray-700/50 backdrop-blur-[2px] bg-white/80 dark:bg-gray-900/80 py-4 px-7 sticky top-0 z-30">
      <div className="flex items-center gap-5">
        <button
          className="block lg:hidden text-black dark:text-white"
          onClick={() => setOpenSideMenu((prevState) => !prevState)}
        >
          {openSideMenu ? (
            <HiOutlineX className="" />
          ) : (
            <HiOutlineMenu className="" />
          )}
        </button>

        <h2 className="text-lg font-medium text-black dark:text-white">
          Expense Tracker
        </h2>
      </div>

      <ThemeToggle />

      {openSideMenu && (
        <div className="fixed top-[61px] -ml-4 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700">
          <SideMenu activeMenu={activeMenu} />
        </div>
      )}
    </div>
  );
};

export default Navbar;
