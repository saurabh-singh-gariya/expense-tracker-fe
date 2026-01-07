import {
  LuHandCoins,
  LuLayoutDashboard,
  LuLogOut,
  LuWalletMinimal,
  LuTrendingUp,
  LuHistory,
} from "react-icons/lu";

export const SIDE_MENU_OPTIONS = [
  {
    id: "01",
    label: "Dashboard",
    icon: LuLayoutDashboard,
    path: "/dashboard",
  },
  {
    id: "02",
    label: "Income",
    icon: LuWalletMinimal,
    path: "/income",
  },
  {
    id: "03",
    label: "Expenses",
    icon: LuHandCoins,
    path: "/expenses",
  },
  {
    id: "04",
    label: "Investments",
    icon: LuTrendingUp,
    path: "/investments",
  },
  {
    id: "05",
    label: "History",
    icon: LuHistory,
    path: "/history",
  },
  {
    id: "06",
    label: "Logout",
    icon: LuLogOut,
    path: "logout",
  },
];
