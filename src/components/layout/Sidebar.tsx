import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  FileText,
  Users,
  Package,
  Boxes,
  BarChart2,
  Settings as SettingsIcon,
  LogOut,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import PATHS from "../../routes/paths";
import useAuth from "../../context/useAuth";

type Item = { to: string; label: string; icon: React.ComponentType<any> };

const SECTIONS: { title?: string; items: Item[] }[] = [
  { title: "General", items: [{ to: PATHS.dashboard, label: "Dashboard", icon: LayoutDashboard }] },
  {
    title: "Management",
    items: [
      { to: PATHS.invoices, label: "Invoices", icon: FileText },
      { to: PATHS.customers, label: "Customers", icon: Users },
      { to: PATHS.products, label: "Products", icon: Package },
      { to: PATHS.inventory, label: "Inventory", icon: Boxes },
      { to: PATHS.reports, label: "Reports", icon: BarChart2 },
    ],
  },
  { title: "Settings", items: [{ to: PATHS.settings, label: "Settings", icon: SettingsIcon }] },
];

export default function Sidebar({ collapsed, onToggle }: { collapsed: boolean; onToggle: () => void }) {
  const location = window.location;
  const navigate = useNavigate();
  const { logout, user } = useAuth();

  function handleLogout() {
    logout();
    navigate(PATHS.login);
  }

  const isParentActive = (basePath: string) =>
    location.pathname === basePath || location.pathname.startsWith(basePath + "/");

  return (
    <aside
      aria-label="Sidebar"
      className={`h-screen bg-white dark:bg-gray-900 border-r dark:border-gray-800 flex flex-col transition-all duration-300 ease-in-out ${
        collapsed ? "w-16" : "w-64"
      } shadow-sm`}
    >
      {/* Branding + toggle */}
      <div className="flex items-center justify-between gap-2 p-3 border-b dark:border-gray-800">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded bg-indigo-600 text-white flex items-center justify-center font-bold">I</div>
          {!collapsed && (
            <div className="flex flex-col leading-tight">
              <span className="font-semibold">Invo</span>
              <span className="text-xs text-slate-400">
                From <span className="text-emerald-700">Cloudtree</span>
              </span>
            </div>
          )}
        </div>

        {/* <button aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"} onClick={onToggle} className="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500">
          {collapsed ? <ChevronRight size={0} /> : <ChevronLeft size={18} />}
        </button> */}
      </div>

      {/* Menu */}
      <nav className="flex-1 overflow-auto p-2" aria-label="Main navigation">
        {SECTIONS.map((section, si) => (
          <div key={si} className="mb-3">
            {!collapsed && section.title && <div className="px-3 pb-2 text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400">{section.title}</div>}
            <ul className="space-y-1">
              {section.items.map(({ to, label, icon: Icon }) => {
                const activeParent = isParentActive(to);
                return (
                  <li key={to} className="relative group">
                    <NavLink
                      to={to}
                      className={({ isActive }) =>
                        `flex items-center gap-3 px-2 py-2 rounded-md transition-colors ${
                          isActive || activeParent ? "bg-gray-100 dark:bg-gray-800 font-medium" : "hover:bg-gray-50 dark:hover:bg-gray-800"
                        } focus:outline-none focus:ring-2 focus:ring-indigo-500`
                      }
                      aria-current={location.pathname === to ? "page" : undefined}
                    >
                      <span className="flex-shrink-0 w-8 h-8 rounded-md flex items-center justify-center text-gray-600 dark:text-gray-300">
                        <Icon size={18} />
                      </span>

                      <span
                        className={`text-sm text-gray-800 dark:text-gray-100 transition-opacity duration-200 ${
                          collapsed ? "opacity-0 pointer-events-none -translate-x-2" : "opacity-100 translate-x-0"
                        }`}
                        aria-hidden={collapsed}
                      >
                        {label}
                      </span>
                    </NavLink>

                    {collapsed && (
                      <div role="tooltip" className="absolute left-full top-1/2 -translate-y-1/2 ml-2 hidden group-hover:block">
                        <div className="whitespace-nowrap rounded-md bg-gray-900 text-white text-xs px-2 py-1 shadow-lg">{label}</div>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* Footer: Add invoice + logout */}
      <div className="p-3 border-t dark:border-gray-800">
        <div className={`mb-2 ${collapsed ? "opacity-0 pointer-events-none" : "opacity-100"}`}>
          <NavLink to={PATHS.addInvoice} className="flex items-center justify-center px-3 py-2 rounded-md bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700">
            + Add Invoice
          </NavLink>
        </div>

        <button onClick={handleLogout} className="w-full flex items-center gap-3 px-2 py-2 rounded-md hover:bg-gray-50 dark:hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500">
          <span className="flex-shrink-0 w-8 h-8 rounded-md flex items-center justify-center text-gray-600 dark:text-gray-300">
            <LogOut size={18} />
          </span>

          <span className={`text-sm text-gray-800 dark:text-gray-100 transition-opacity duration-200 ${collapsed ? "opacity-0 pointer-events-none" : "opacity-100"}`}>
            Sign out
          </span>
        </button>
      </div>
    </aside>
  );
}
