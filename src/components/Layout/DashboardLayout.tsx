import React from "react";
import { useSelector } from "react-redux";
import type { RootState } from "../../store/store";
import Navbar from "./Navbar";
import SideMenu from "./SideMenu";

const DashboardLayout = ({ children, activeMenu }) => {
  const { user, isAuthenticated } = useSelector(
    (state: RootState) => state.auth
  );
  return (
    <div className="">
      <Navbar activeMenu={activeMenu} />

      {isAuthenticated && user && (
        <div className="flex">
          <div className="max-[1080px]:hidden">
            <SideMenu activeMenu={activeMenu} />
          </div>

          <div className="grow mx-5">{children}</div>
        </div>
      )}
    </div>
  );
};

export default DashboardLayout;
