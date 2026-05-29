"use client";

import { useDssRestock } from "@/hooks/useDashboard";
import { IconAlertTriangle, IconInfoCircle, IconTrendingUp } from "@tabler/icons-react";

export default function DecisionSupportSystemCard() {
  const { data } = useDssRestock();
  const restockItems = Array.isArray(data) ? data : (data?.data || []);

  if (restockItems.length === 0) {
    return (
      <div className="flex flex-col gap-4 h-full min-h-[300px]">
        <div className="flex flex-col items-start">
          <h2 className="text-md font-medium text-zinc-700 dark:text-zinc-200">
            Decision Support System
          </h2>
          <span className="text-xs text-zinc-400 dark:text-zinc-500">
            Restock Recommendations
          </span>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center gap-3">
          <div className="w-12 h-12 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
            <IconInfoCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
          </div>
          <div className="flex flex-col items-center">
            <p className="text-sm font-medium text-zinc-700 dark:text-zinc-200">
              Stock is safe
            </p>
            <p className="text-xs text-zinc-400 dark:text-zinc-500 mt-1">
              No items need immediate restocking.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const getPriorityColor = (priority) => {
    switch (priority?.toUpperCase()) {
      case "HIGH":
        return "bg-red-700 text-white dark:bg-red-500/20 dark:text-red-400";
      case "MEDIUM":
        return "bg-amber-700 text-white dark:bg-amber-500/20 dark:text-amber-400";
      case "LOW":
        return "bg-green-700 text-white dark:bg-green-500/20 dark:text-green-400";
      default:
        return "bg-zinc-100 text-zinc-700 dark:bg-zinc-500/20 dark:text-zinc-400";
    }
  };

  const getPriorityIcon = (priority) => {
    switch (priority?.toUpperCase()) {
      case "HIGH":
        return (
          <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0 bg-red-700">
            <IconAlertTriangle size={20} className="text-white" />
          </div>
        );
      case "MEDIUM":
        return (
          <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0 bg-amber-700 dark:bg-amber-900/30">
            <IconTrendingUp size={20} className="text-amber-600 dark:text-amber-400" />
          </div>
        );
      case "LOW":
        return (
          <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0 bg-green-100 dark:bg-green-900/30">
            <IconInfoCircle size={20} className="text-green-600 dark:text-green-400" />
          </div>
        );
      default:
        return (
          <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0 bg-zinc-100 dark:bg-zinc-900/30">
            <IconAlertTriangle size={20} className="text-zinc-600 dark:text-zinc-400" />
          </div>
        );
    }
  };

  return (
    <div className="flex flex-col gap-4 h-full min-h-[300px]">
      <div className="flex flex-col items-start">
        <h2 className="text-md font-medium text-zinc-700 dark:text-zinc-200">
          Decision Support System
        </h2>
        <span className="text-xs text-zinc-400 dark:text-zinc-500">
          Restock Recommendations
        </span>
      </div>

      <div className="flex-1 flex flex-col gap-3 overflow-y-auto pr-1 scrollbar-thin">
        {restockItems.map((item, index) => (
          <div
            key={item.item_id || index}
            className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 p-3 border border-zinc-200 dark:border-zinc-700/50 rounded-lg bg-white dark:bg-zinc-800/50 transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-700/50"
          >
            <div className="flex items-center gap-3 w-full md:w-auto">
              {getPriorityIcon(item.priority)}
              <div className="flex flex-col min-w-0">
                <p className="text-sm font-medium text-zinc-700 dark:text-zinc-200 truncate max-w-[200px]">
                  {item.item_name}
                </p>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-xs text-zinc-500 dark:text-zinc-400">
                    {item.warehouse}
                  </span>
                  <span className="text-[10px] text-zinc-300 dark:text-zinc-600">•</span>
                  <span className="text-xs text-zinc-500 dark:text-zinc-400" title="Total Usage (30 Days)">
                    Usage: {item.total_usage}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between w-full md:w-auto gap-4 md:gap-5 mt-2 md:mt-0 pl-13 md:pl-0">
              <div className="flex flex-col items-start md:items-end min-w-[60px]">
                <span className="text-[10px] text-zinc-400 uppercase tracking-wider font-medium">Avg/Day</span>
                <span className="text-xs font-medium text-zinc-700 dark:text-zinc-200">
                  {item.average_daily_usage.toFixed(2)}
                </span>
              </div>
              <div className="flex flex-col items-start md:items-end min-w-[60px]">
                <span className="text-[10px] text-zinc-400 uppercase tracking-wider font-medium">Gap</span>
                <span className="text-xs font-medium text-red-500">
                  {item.stock_gap.toFixed(2)}
                </span>
              </div>
              <div className="flex flex-col items-start md:items-end min-w-[60px]">
                <span className="text-[10px] text-zinc-400 uppercase tracking-wider font-medium">Stock</span>
                <span className="text-xs font-medium text-zinc-700 dark:text-zinc-200">
                  {item.current_stock}
                </span>
              </div>
              <div className="flex flex-col items-start md:items-end min-w-[60px]">
                <span className="text-[10px] text-zinc-400 uppercase tracking-wider font-medium">ROP</span>
                <span className="text-xs font-medium text-zinc-700 dark:text-zinc-200">
                 {item.reorder_point.toFixed(1)}
                </span>
              </div>
              <div className="flex flex-col items-start md:items-end min-w-[60px]">
                <span className="text-[10px] text-zinc-400 uppercase tracking-wider font-medium">SAW Score</span>
                <span className="text-xs font-medium text-zinc-700 dark:text-zinc-200">
                  {item.saw_score.toFixed(4)}
                </span>
              </div>
              <div className={`px-2 py-1 rounded-md text-[10px] font-semibold tracking-wider min-w-[60px] text-center ${getPriorityColor(item.priority)}`}>
                {item.priority}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
