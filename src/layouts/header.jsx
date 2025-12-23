import { useTheme } from "@/hooks/use-theme";
import {
  Bell,
  ChevronsLeft,
  Moon,
  Search,
  Sun,
} from "lucide-react";
import profileImg from "@/assets/profile-image.jpg";
import PropTypes from "prop-types";

export const Header = ({ collapsed, setCollapsed }) => {
  const { theme, setTheme } = useTheme();

  return (
    <header className="sticky top-0 z-20 flex h-[64px] items-center justify-between border-b border-slate-200 bg-white px-4 shadow-sm transition-colors dark:border-slate-800 dark:bg-slate-900">
      
      {/* Left Section */}
      <div className="flex items-center gap-x-3">
        <button
          className="btn-ghost size-10 rounded-lg transition hover:bg-slate-100 dark:hover:bg-slate-800"
          onClick={() => setCollapsed(!collapsed)}
        >
          <ChevronsLeft
            size={20}
            className={`transition-transform ${collapsed ? "rotate-180" : ""}`}
          />
        </button>

        {/* Search */}
        <div className="input flex w-[260px] items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 dark:border-slate-700 dark:bg-slate-800">
          <Search size={18} className="text-slate-400" />
          <input
            type="text"
            placeholder="Search..."
            className="w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400 dark:text-slate-100"
          />
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-x-3">
        
        {/* Theme Toggle */}
        <button
          className="btn-ghost size-10 rounded-lg transition hover:bg-slate-100 dark:hover:bg-slate-800"
          onClick={() => setTheme(theme === "light" ? "dark" : "light")}
        >
          <Sun size={20} className="dark:hidden" />
          <Moon size={20} className="hidden dark:block" />
        </button>

        {/* Notifications */}
        <button className="relative btn-ghost size-10 rounded-lg transition hover:bg-slate-100 dark:hover:bg-slate-800">
          <Bell size={20} />
          <span className="absolute right-2 top-2 size-2 rounded-full bg-red-500" />
        </button>

        {/* Profile Image */}
        <button className="group relative size-10 overflow-hidden rounded-full border border-slate-200 dark:border-slate-700">
          <img
            src={profileImg}
            alt="Profile"
            className="size-full object-cover transition-transform duration-300 group-hover:scale-110"
          />
        </button>
      </div>
    </header>
  );
};

Header.propTypes = {
  collapsed: PropTypes.bool,
  setCollapsed: PropTypes.func,
};
