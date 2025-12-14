import React from "react";
import PanelCard from "./PanelCard";

export default function RecentInvoicesCard() {
  return (
    <PanelCard title="Recent invoices">
      <p className="text-sm text-gray-500 dark:text-gray-400">
        No invoices yet — create your first invoice to get started.
      </p>
    </PanelCard>
  );
}
