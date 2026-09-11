import {
  LayoutDashboard,
  FolderKanban,
  ShieldAlert,
  Bell,
  BarChart3,
  LogOut,
  Clock3,
} from "lucide-react";

import { NavLink } from "react-router-dom";
import useAuth from "../../hooks/useAuth";

const Sidebar = () => {
  const { logout } = useAuth();

  const menuItems = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "Projects",
      path: "/projects",
      icon: FolderKanban,
    },
    {
      name: "Risk Analysis",
      path: "/risk-analysis",
      icon: ShieldAlert,
    },
    {
      name: "Alerts",
      path: "/alerts",
      icon: Bell,
    },
    {
      name: "Analytics",
      path: "/analytics",
      icon: BarChart3,
    },
  ];

  return (
    <aside className="flex min-h-[calc(100vh-2rem)] w-[210px] shrink-0 flex-col rounded-[26px] bg-[#aeb8c3] px-4 py-6 text-[#26323d] shadow-sm">

      {/* Navigation */}
      <nav className="flex-1">

        {/* Manage Label */}
        <p className="mb-4 px-3 text-[10px] font-semibold tracking-[0.14em] text-[#5f6b76]">
          MANAGE
        </p>

        <div className="space-y-2">

          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-[#c7d0d8] text-[#202a33] shadow-sm"
                      : "text-[#303b45] hover:bg-[#bbc5ce]"
                  }`
                }
              >
                <Icon size={18} strokeWidth={2} />

                <span>{item.name}</span>
              </NavLink>
            );
          })}

        </div>


        {/* Recent Section */}
        <div className="mt-10">

          <p className="mb-4 px-3 text-[10px] font-semibold tracking-[0.14em] text-[#5f6b76]">
            RECENT
          </p>

          <div className="space-y-2">

            <div className="flex items-center gap-3 rounded-xl px-3 py-2.5">

              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#91a0ad] text-[10px] font-semibold text-white">
                PM
              </div>

              <span className="truncate text-sm text-[#34404a]">
                Recent Project
              </span>

            </div>


            <div className="flex items-center gap-3 rounded-xl px-3 py-2.5">

              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#91a0ad] text-[10px] font-semibold text-white">
                PR
              </div>

              <span className="truncate text-sm text-[#34404a]">
                Project Review
              </span>

            </div>

          </div>

        </div>

      </nav>


      {/* Logout */}
      <div className="mt-auto border-t border-[#96a3ae] pt-4">

        <button
          onClick={logout}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-[#303b45] transition hover:bg-[#bbc5ce]"
        >
          <LogOut size={18} />

          Logout

        </button>

      </div>

    </aside>
  );
};

export default Sidebar;