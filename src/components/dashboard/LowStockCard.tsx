import React from "react";
import PanelCard from "./PanelCard";

const MOCK_LOW_STOCK = [
  { name: "HDMI Cable", qty: "12 pcs" },
  { name: "Mouse", qty: "8 pcs" },
];

export default function LowStockCard() {
  return (
    <PanelCard title="Low Stock">
      <ul className="space-y-2 text-sm dark:text-gray-300">
        {MOCK_LOW_STOCK.map((item) => (
          <li key={item.name} className="flex justify-between">
            <span>{item.name}</span>
            <span>{item.qty}</span>
          </li>
        ))}
      </ul>
    </PanelCard>
  );
}
