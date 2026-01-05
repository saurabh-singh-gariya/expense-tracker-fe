import React from "react";
import { SIDE_MENU_OPTIONS } from "../../utils/data";
import { useDispatch, useSelector } from "react-redux";
import { type AppDispatch, type RootState } from "../../store/store";
import { useNavigate } from "react-router-dom";
import { logout } from "../../store/authSlice";
import CharAvatar from "../Cards/CharAvatar";

const SideMenu = ({ activeMenu }) => {
  const { user } = useSelector((state: RootState) => state.auth);
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  const handleMenuSelect = (route) => {
    if (route === "logout") {
      dispatch(logout());
      return;
    }

    navigate(route);
  };

  return (
    <div className="w-64 h-[calc(100vh-62px)] bg-white border-r border-gray-200/50 p-5 sticky top-[62px] z-20">
      <div className="flex flex-col items-center justify-center gap-3 mt-3 mb-4.5">
        {!user?.profileImageUrl ? (
          <img
            src={user?.profileImageUrl || ""}
            className="w-20 h-20 bg-slate-400 rounded-full object-cover border-3 border-primary shadow-2xl transition-transform duration-300 hover:scale-105 cursor-pointer"
            onClick={() => {}}
            alt={user.fullName || "Profile Image"}
          />
        ) : (
          <CharAvatar fullName={user?.fullName || ""} size="w-20 h-20" />
        )}
        <h5 className="text-gray-800 font-medium leading-6">
          {user?.fullName || ""}
        </h5>
      </div>

      {SIDE_MENU_OPTIONS.map((item, index) => (
        <button
          key={`menu_${index}_${item.id}`}
          className={`w-full flex items-center gap-4 text-[15px] 
         px-6 py-3 rounded-lg mb-3 cursor-pointer  ${
          activeMenu === item.label ? "text-white bg-primary hover:bg-primary" : "hover:bg-violet-100"
        }`}
          onClick={() => handleMenuSelect(item.path)}
        >
          <item.icon className="text-xl" />
          {item.label}
        </button>
      ))}
    </div>
  );
};

export default SideMenu;
