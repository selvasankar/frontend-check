import React from "react";
import PanelCard from "./PanelCard";

const MOCK_CUSTOMERS = [
  { name: "Raj Stores", amount: "₹ 28,000" },
  { name: "MK Traders", amount: "₹ 12,400" },
  { name: "Rani Mart", amount: "₹ 9,500" },
];

export default function TopCustomersCard() {
  return (
    <PanelCard title="Top Customers">
      <ul className="space-y-2 text-sm dark:text-gray-300">
        {MOCK_CUSTOMERS.map((c) => (
          <li key={c.name} className="flex justify-between">
            <span>{c.name}</span>
            <span>{c.amount}</span>
          </li>
        ))}
      </ul>
    </PanelCard>
  );
}
