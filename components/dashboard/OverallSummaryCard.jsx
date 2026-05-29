"use client";

import {
  IconBox,
  IconBuildingWarehouse,
  IconUsers,
  IconTags,
  IconBuildingStore,
} from "@tabler/icons-react";
import { useOverallSummary } from "@/hooks/useDashboard";

export default function OverallSummaryCard() {
  const { data } = useOverallSummary();

  const items = [
    {
      label: "Items",
      value: data?.total_item || 0,
      icon: <IconBox size={20} className="text-white" />,
      bg: "bg-sky-700",
    },
    {
      label: "Warehouses",
      value: data?.total_warehouse || 0,
      icon: (
        <IconBuildingWarehouse
          size={20}
          className="text-white"
        />
      ),
      bg: "bg-sky-700",
    },
    {
      label: "Suppliers",
      value: data?.total_supplier || 0,
      icon: (
        <IconBuildingStore
          size={20}
          className="text-white"
        />
      ),
      bg: "bg-sky-700",
    },
    {
      label: "Categories",
      value: data?.total_item_categories || 0,
      icon: <IconTags size={20} className="text-white" />,
      bg: "bg-sky-700",
    },
  ];

  return (
    <div className="flex flex-col gap-6 h-full">
      <div className="flex flex-col items-start">
        <h2 className="text-md font-medium text-zinc-700 dark:text-zinc-200">
          Data Summary
        </h2>
        <span className="text-xs text-zinc-400 dark:text-zinc-500">
          All data
        </span>
      </div>
      <div className="flex-1 grid grid-cols-2 gap-y-4 gap-x-2 content-center">
        {items.map((item, idx) => (
          <div key={idx} className="flex items-center gap-3">
            <div
              className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${item.bg}`}
            >
              {item.icon}
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-semibold text-zinc-700 dark:text-zinc-300 leading-tight">
                {item.value}
              </span>
              <span className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wide">
                {item.label}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
