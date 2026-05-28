"use client"

import { useItemSummary } from "@/hooks/useDashboard"
import { IconPackageExport, IconCashRegister, IconTrendingUp, IconTrendingDown, IconMinus } from "@tabler/icons-react"

export default function ItemStats() {
  const { data: res } = useItemSummary();

  const processTrend = (thisMonth, lastMonth) => {
    let growthRate = 0
    let hasPriorData = true
    if (lastMonth === 0) {
      hasPriorData = false
      if (thisMonth > 0) growthRate = 100
    } else {
      growthRate = ((thisMonth - lastMonth) / lastMonth) * 100
    }

    let trend = "neutral"
    if (growthRate > 0) trend = "up"
    else if (growthRate < 0) trend = "down"

    return {
      thisMonthCount: thisMonth,
      growthRate: Math.abs(growthRate).toFixed(1),
      trend,
      hasPriorData
    }
  }

  const stats = {
    usedItem: processTrend(res?.used_item?.this_month || 0, res?.used_item?.last_month || 0),
    purchaseOrder: processTrend(res?.purchase_order?.this_month || 0, res?.purchase_order?.last_month || 0)
  };

  const renderStatCard = (title, icon, data) => {
    if (!data) return null;
    const progressBarWidth = data.growthRate === "0.0" ? "100%" : `${Math.min(Number(data.growthRate), 100)}%`;
    
    return (
      <div className="flex flex-col gap-1 min-w-[140px]">
        <div className="flex items-center gap-1.5 text-zinc-500 dark:text-zinc-400 text-xs uppercase font-medium">
            {title}
        </div>
        <div className="flex items-baseline gap-2 mt-0.5">
          <span className="text-2xl font-semibold text-zinc-800 dark:text-zinc-100">
            {data.thisMonthCount.toLocaleString()}
          </span>
          <div
            className={`flex items-center text-sm font-medium ${
              !data.hasPriorData
                ? "text-zinc-500 dark:text-zinc-400"
                : data.trend === "up"
                ? "text-emerald-500"
                : data.trend === "down"
                ? "text-red-500"
                : "text-zinc-400"
            }`}
          >
            {!data.hasPriorData ? (
              <span className="text-xs bg-zinc-100 dark:bg-zinc-700/50 px-2 py-0.5 rounded-full ml-1">No prior data</span>
            ) : (
              <>
                {data.trend === "up" ? "+" : data.trend === "down" ? "-" : ""}
                {data.growthRate}%
                {data.trend === "up" && <IconTrendingUp size={16} className="ml-0.5 stroke-2" />}
                {data.trend === "down" && <IconTrendingDown size={16} className="ml-0.5 stroke-2" />}
                {data.trend === "neutral" && <IconMinus size={16} className="ml-0.5 stroke-2" />}
              </>
            )}
          </div>
        </div>
        {/* Progress Bar indicator */}
        <div className="w-full h-[3px] bg-zinc-200 dark:bg-zinc-700 rounded-full mt-1.5 overflow-hidden">
          <div 
            className={`h-full rounded-full ${
              !data.hasPriorData ? "bg-zinc-300 dark:bg-zinc-600" : data.trend === "down" ? "bg-red-500" : data.trend === "up" ? "bg-emerald-500" : "bg-zinc-400"
            }`} 
            style={{ width: !data.hasPriorData || data.trend === "neutral" ? "100%" : progressBarWidth }} 
          />
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap gap-8 mt-4">
      {renderStatCard("Used Items Trend", <IconPackageExport size={16} />, stats.usedItem)}
      {renderStatCard("Purchase Order Trend", <IconCashRegister size={16} />, stats.purchaseOrder)}
    </div>
  )
}
