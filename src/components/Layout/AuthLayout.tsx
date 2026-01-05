import React from "react";
import CARD from "../../assets/images/card.png";
import { LuTrendingUpDown } from "react-icons/lu";

const AuthLayout = ({ children }) => {
  return (
    <div className="flex">
      <div className="w-screen h-screen md:w-[60vw] px-12 pt-8 pb-12">
        <h2 className="text-3xl font-semibold text-black">Expense Tracker</h2>
        {children}
      </div>

      <div className="hidden md:block w-[40vw] h-screen bg-violet-50 bg-cover bg-no-repeat bg-center overflow-hidden p-8 relative">
        <div className="w-48 h-48 rounded-[40px] bg-purple-600 absolute -top-7 -left-5" />
        <div className="w-48 h-48 rounded-[40px] border-[20px] border-fuchsia-600 absolute top-[30%] -right-10" />
        <div className="w-48 h-48 rounded-[40px] bg-violet-600 absolute -bottom-7 -left-5" />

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
          className="w-64 lg:w-[90%] absolute bottom-10 shadow-lg shadow-blue-400/15 rounded-lg"
        />
      </div>
    </div>
  );
};

const StatsInfoCard = ({ icon, label, value, color = "text-blue-500" }) => {
  return (
    <div className="flex gap-6 bg-white p-4 rounded-lg shadow-md shadow-purple-500/10 border border-gray-200/10 z-10">
      <div
        className={`w-12 h-12 flex items-center justify-center text-[26px] text-white ${color} rounded-full drop-shadow-xl`}
      >
        {icon}
      </div>
      <div>
        <h6 className="text-xs mb-1 text-gray-700">{label}</h6>
        <span className="text-[20px]">{value}</span>
      </div>
    </div>
  );
};

export default AuthLayout;
