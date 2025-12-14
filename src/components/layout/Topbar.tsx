import React from "react";
import { useNavigate } from "react-router-dom";
import { Sun, Moon, Search as SearchIcon, Bell } from "lucide-react";
import PATHS from "../../routes/paths";

export default function Topbar({
  onToggleSidebar,
  onToggleTheme,
  profileName,
  isDark,
}: {
  onToggleSidebar?: () => void;
  onToggleTheme?: () => void;
  profileName?: string | null;
  isDark?: boolean;
}) {
  const navigate = useNavigate();
  const name = profileName ?? "Selva";
  const initial = (name || "S").trim()[0].toUpperCase();

  function goToProfile() {
    navigate(PATHS.profile);
  }

  return (
    <header className="w-full flex items-center justify-between px-4 py-3 border-b bg-white dark:bg-gray-800 dark:border-gray-700">
      <div className="flex items-center gap-3">
        <button aria-label="Toggle sidebar" onClick={onToggleSidebar} className="p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500">
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        <div className="text-lg font-semibold">Smart Invoices & Inventory</div>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden sm:flex items-center bg-gray-100 dark:bg-gray-700 rounded-md px-2 py-1">
          <SearchIcon className="w-4 h-4 text-gray-500 dark:text-gray-300" />
          <input className="ml-2 bg-transparent outline-none text-sm placeholder-gray-500 dark:placeholder-gray-300" placeholder="Search invoices, customers..." aria-label="Search" />
        </div>

        <button className="p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500" aria-label="Notifications">
          <Bell className="w-5 h-5" />
        </button>

        <button aria-label="Toggle theme" onClick={onToggleTheme} className="p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500" title={isDark ? "Switch to light mode" : "Switch to dark mode"}>
          {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>

        <button onClick={goToProfile} aria-label={`Open profile for ${name}`} className="flex items-center gap-2 p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500">
          <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-600 flex items-center justify-center text-sm font-medium text-gray-800 dark:text-white">{initial}</div>
          <span className="hidden sm:inline">{name}</span>
        </button>
      </div>
    </header>
  );
}
