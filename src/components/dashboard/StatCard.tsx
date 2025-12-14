import React from "react";

type StatCardProps = {
  label: string;
  value: string | number;
  helperText?: string;
};

export default function StatCard({ label, value, helperText }: StatCardProps) {
  return (
    <div className="bg-white dark:bg-gray-900 border dark:border-gray-700 rounded-lg p-4 flex flex-col gap-1">
      <span className="text-sm text-gray-500 dark:text-gray-400">{label}</span>
      <span className="text-2xl font-bold dark:text-white">{value}</span>
      {helperText && (
        <span className="text-xs text-gray-400 dark:text-gray-500">
          {helperText}
        </span>
      )}
    </div>
  );
}
