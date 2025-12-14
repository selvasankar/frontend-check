import React from "react";

type PanelCardProps = {
  title: string;
  children: React.ReactNode;
};

export default function PanelCard({ title, children }: PanelCardProps) {
  return (
    <div className="bg-white dark:bg-gray-900 border dark:border-gray-700 rounded-lg p-4">
      <h4 className="font-semibold mb-2 dark:text-white">{title}</h4>
      {children}
    </div>
  );
}
