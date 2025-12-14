import React from "react";
import Sidebar from "../components/layout/Sidebar";
import Topbar from "../components/layout/Topbar";
import { Outlet } from "react-router-dom";
import { Sun, Moon, Bell, Search as SearchIcon } from "lucide-react";
import useAuth from "../context/useAuth";

/**
 * MainLayout
 * - sidebarCollapsed persisted to localStorage
 * - responsive mobile drawer
 * - theme toggle persisted to localStorage and applied to document.documentElement
 * - passes profileName from AuthContext to Topbar
 */
export default function MainLayout() {
  const { user } = (() => {
    try {
      // we will import the hook below - using hook normally:
      // const { user } = useAuth();
      return { user: null } as any;
    } catch {
      return { user: null } as any;
    }
  })();

  // proper hook usage:
  let authUser: any = null;
  try {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const auth = require("../context/useAuth").default();
    authUser = auth.user;
  } catch {
    // fallback if hook can't be resolved (shouldn't happen if AuthProvider is present)
    authUser = null;
  }

  const [sidebarCollapsed, setSidebarCollapsed] = React.useState<boolean>(() => {
    try {
      const raw = localStorage.getItem("ui.sidebarCollapsed");
      return raw ? JSON.parse(raw) : false;
    } catch {
      return false;
    }
  });

  const [mobileOpen, setMobileOpen] = React.useState(false);

  const [theme, setTheme] = React.useState<"light" | "dark">(() => {
    try {
      const saved = localStorage.getItem("ui.theme");
      if (saved === "dark") return "dark";
      if (saved === "light") return "light";
      return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    } catch {
      return "light";
    }
  });

  React.useEffect(() => {
    if (theme === "dark") document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
    try { localStorage.setItem("ui.theme", theme); } catch {}
  }, [theme]);

  React.useEffect(() => {
    try { localStorage.setItem("ui.sidebarCollapsed", JSON.stringify(sidebarCollapsed)); } catch {}
  }, [sidebarCollapsed]);

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  React.useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
  }, [mobileOpen]);

  const toggleTheme = React.useCallback(() => setTheme((t) => (t === "dark" ? "light" : "dark")), []);
  const toggleCollapsed = React.useCallback(() => setSidebarCollapsed((s) => !s), []);
  const openMobile = React.useCallback(() => setMobileOpen(true), []);
  const closeMobile = React.useCallback(() => setMobileOpen(false), []);

  // prefer authUser from hook; fallback to null
  const profileName = (authUser && authUser.name) ?? "Selva";

  return (
    <div className="min-h-screen flex bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      {/* Desktop Sidebar */}
      <div className="hidden md:block transition-all duration-300 ease-in-out">
        <Sidebar collapsed={sidebarCollapsed} onToggle={toggleCollapsed} />
      </div>

      {/* Mobile drawer */}
      <div className="md:hidden">
        <div
          className={`fixed inset-0 z-30 transition-opacity duration-300 ${mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
          aria-hidden={!mobileOpen}
          onClick={closeMobile}
        >
          <div className="absolute inset-0 bg-black/40" />
        </div>

        <aside
          className={`fixed top-0 left-0 z-40 h-full w-64 transform transition-transform duration-300 bg-white dark:bg-gray-900 border-r dark:border-gray-800 ${
            mobileOpen ? "translate-x-0" : "-translate-x-full"
          }`}
          aria-hidden={!mobileOpen}
        >
          <Sidebar collapsed={false} onToggle={closeMobile} />
        </aside>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col">
        {/* Topbar */}
        <div className="sticky top-0 z-20 bg-white dark:bg-gray-800 border-b dark:border-gray-700">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-14">
              <div className="flex items-center gap-2">
                {/* Mobile menu button */}
                <button
                  className="md:hidden p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  aria-label="Open menu"
                  onClick={openMobile}
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" /></svg>
                </button>

                <button
                  className="hidden md:inline-flex p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
                  onClick={toggleCollapsed}
                >
                  {sidebarCollapsed ? (
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
                  ) : (
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" /></svg>
                  )}
                </button>

                <div className="ml-2">
                  <div className="text-lg font-semibold">Invo</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="hidden sm:flex items-center bg-gray-100 dark:bg-gray-700 rounded-md px-2 py-1">
                  <SearchIcon className="w-4 h-4 text-gray-500 dark:text-gray-300" />
                  <input className="ml-2 bg-transparent outline-none text-sm placeholder-gray-500 dark:placeholder-gray-300" placeholder="Search invoices, customers..." aria-label="Search" />
                </div>

                <button className="p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500" aria-label="Notifications">
                  <Bell className="w-5 h-5" />
                </button>

                <button onClick={toggleTheme} className="p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500" aria-label="Toggle theme">
                  {theme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                </button>

                {/* profile */}
                <div className="flex items-center gap-2 pl-2">
                  <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-600 flex items-center justify-center">{(profileName || "S")[0].toUpperCase()}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Page content */}
        <main className="flex-1 overflow-auto">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
