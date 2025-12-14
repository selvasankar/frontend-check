import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import PATHS from "./paths";

import Dashboard from "../pages/Dashboard";
import LoginPage from "../pages/LoginPage";
import RegisterPage from "../pages/RegisterPage";
import Customers from "../pages/Customers";
import Invoices from "../pages/Invoices";
import AddInvoice from "../pages/AddInvoice";
import Products from "../pages/Products";
import Inventory from "../pages/Inventory";
import Reports from "../pages/Reports";
import Settings from "../pages/Settings";
import Profile from "../pages/Profile";

import ProtectedRoute from "../components/ProtectedRoute";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path={PATHS.root} element={<Navigate to={PATHS.dashboard} replace />} />
        <Route path={PATHS.login} element={<LoginPage />} />
        <Route path={PATHS.register} element={<RegisterPage />} />

        <Route
          path="/"
          element={
            <ProtectedRoute>
              <MainLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to={PATHS.dashboard} replace />} />
          <Route path={PATHS.dashboard.replace(/^\//, "")} element={<Dashboard />} />
          <Route path={PATHS.customers.replace(/^\//, "")} element={<Customers />} />
          <Route path={PATHS.invoices.replace(/^\//, "")} element={<Invoices />} />
          <Route path={PATHS.addInvoice.replace(/^\//, "")} element={<AddInvoice />} />
          <Route path={PATHS.products.replace(/^\//, "")} element={<Products />} />
          <Route path={PATHS.inventory.replace(/^\//, "")} element={<Inventory />} />
          <Route path={PATHS.reports.replace(/^\//, "")} element={<Reports />} />
          <Route path={PATHS.settings.replace(/^\//, "")} element={<Settings />} />
          <Route path={PATHS.profile.replace(/^\//, "")} element={<Profile />} />
        </Route>

        <Route path="*" element={<Navigate to={PATHS.dashboard} replace />} />
      </Routes>
    </BrowserRouter>
  );
}
