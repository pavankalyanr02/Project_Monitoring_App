
import {
  LayoutDashboard,
  FolderKanban,
  ShieldAlert,
  Bell,
  BarChart3,
  User,
  LogOut,
  ShieldCheck,
} from "lucide-react";

import { NavLink } from "react-router-dom";
import useAuth from "../../hooks/useAuth";

const Sidebar = () => {
  const { user, logout } = useAuth();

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
    {
      name: "Profile",
      path: "/profile",
      icon: User,
    },
  ];

  return (
    <aside className="flex min-h-[calc(100vh-2rem)] w-[250px] shrink-0 flex-col rounded-2xl border border-[#243B5D] bg-[#172B4D] px-4 py-6 text-slate-300 shadow-xl">

      {/* Brand Header */}
      <div className="mb-9 flex items-center gap-3 px-2">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-900/30">
          <ShieldCheck size={23} strokeWidth={2} />
        </div>

        <div>
          <h2 className="text-base font-extrabold tracking-wide text-white">
            PAIMANA
          </h2>

          <p className="text-[11px] font-medium tracking-wide text-slate-400">
            Project Monitor
          </p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1">
        <p className="mb-4 px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
          Workspace
        </p>

        <div className="space-y-1.5">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `group relative flex items-center gap-3 rounded-xl px-3.5 py-3 text-sm transition-all duration-200 ${
                    isActive
                      ? "bg-blue-600 font-semibold text-white shadow-lg shadow-blue-950/30"
                      : "font-medium text-slate-400 hover:bg-[#223A5D] hover:text-white"
                  }`
                }
              >
                <Icon
                  size={18}
                  strokeWidth={1.9}
                  className="shrink-0"
                />

                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </div>
      </nav>

      {/* User Info & Logout */}
      <div className="mt-auto border-t border-slate-700/70 pt-5">
        <div className="mb-4 flex items-center gap-3 px-2">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-600 bg-[#223A5D] text-sm font-bold text-blue-300">
            {user?.name
              ? user.name.charAt(0).toUpperCase()
              : "U"}
          </div>

          <div className="min-w-0">
            <p className="truncate text-xs font-semibold text-white">
              {user?.name || "User"}
            </p>

            <span className="text-[10px] font-medium capitalize text-blue-300">
              {user?.role || "Viewer"}
            </span>
          </div>
        </div>

        <button
          onClick={logout}
          className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-rose-300 transition-colors hover:bg-rose-500/10 hover:text-rose-200"
        >
          <LogOut size={16} />
          Sign Out
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
