// client/src/pages/Dashboard.tsx
import React from "react";
import { Link } from "react-router-dom";
import PATHS from "../routes/paths";
import StatCard from "../components/dashboard/StatCard";
import RecentInvoicesCard from "../components/dashboard/RecentInvoicesCard";
import TopCustomersCard from "../components/dashboard/TopCustomersCard";
import LowStockCard from "../components/dashboard/LowStockCard";

export default function Dashboard() {
  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">
              Dashboard
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Invoice and Inventory Management overview
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              to={PATHS.addInvoice}
              className="px-3 py-2 rounded-md bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 transition"
            >
              New Invoice
            </Link>
            <Link
              to="/customers/new"
              className="px-3 py-2 rounded-md bg-white border text-sm font-medium shadow-sm
                         hover:bg-gray-50 dark:bg-gray-700 dark:border-gray-600 dark:text-white
                         dark:hover:bg-gray-600"
            >
              Add Customer
            </Link>
          </div>
        </div>

        {/* Stat cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <StatCard label="Invoices" value={12} />
          <StatCard label="Due" value={3} />
          <StatCard label="Revenue (30d)" value="₹45,200" />
        </div>

        {/* Main content: recent + right column */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left: recent invoices */}
          <div className="lg:col-span-2">
            <RecentInvoicesCard />
          </div>

          {/* Right: top customers + low stock */}
          <aside className="lg:col-span-1 space-y-4">
            <TopCustomersCard />
            <LowStockCard />
          </aside>
        </div>
      </div>
    </div>
  );
}
