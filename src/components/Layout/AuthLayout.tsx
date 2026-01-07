import React from "react";
import CARD from "../../assets/images/card.png";
import { LuTrendingUpDown } from "react-icons/lu";
import ThemeToggle from "../ThemeToggle";

const AuthLayout = ({ children }) => {
  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <div className="w-screen h-screen md:w-[60vw] px-12 pt-8 pb-12 bg-white dark:bg-gray-900 transition-colors relative">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-3xl font-semibold text-black dark:text-white">Expense Tracker</h2>
          <ThemeToggle />
        </div>
        {children}
      </div>

      <div className="hidden md:block w-[40vw] h-screen bg-violet-50 dark:bg-violet-900/20 bg-cover bg-no-repeat bg-center overflow-hidden p-8 relative transition-colors">
        <div className="w-48 h-48 rounded-[40px] bg-purple-600 dark:bg-purple-700 absolute -top-7 -left-5 transition-colors" />
        <div className="w-48 h-48 rounded-[40px] border-[20px] border-fuchsia-600 dark:border-fuchsia-700 absolute top-[30%] -right-10 transition-colors" />
        <div className="w-48 h-48 rounded-[40px] bg-violet-600 dark:bg-violet-700 absolute -bottom-7 -left-5 transition-colors" />

        <div className="grid grid-cols-1 z-20">
          <StatsInfoCard
            icon={<LuTrendingUpDown />}
            label="Track Your Income"
            //rupee sign
            value="₹50,500"
            color="bg-primary"
          />
        </div>

        <img
          src={CARD}
          alt="Card"
          className="w-64 lg:w-[90%] absolute bottom-10 shadow-lg shadow-blue-400/15 dark:shadow-blue-900/30 rounded-lg"
        />
      </div>
    </div>
  );
};

const StatsInfoCard = ({ icon, label, value, color = "text-blue-500" }) => {
  return (
    <div className="flex gap-6 bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md shadow-purple-500/10 dark:shadow-purple-900/20 border border-gray-200/10 dark:border-gray-700/30 z-10 transition-colors">
      <div
        className={`w-12 h-12 flex items-center justify-center text-[26px] text-white ${color} rounded-full drop-shadow-xl`}
      >
        {icon}
      </div>
      <div>
        <h6 className="text-xs mb-1 text-gray-700 dark:text-gray-300">{label}</h6>
        <span className="text-[20px] text-gray-900 dark:text-gray-100">{value}</span>
      </div>
    </div>
  );
};

export default AuthLayout;
