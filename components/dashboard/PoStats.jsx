"use client"

import { useState, useEffect, useCallback } from "react"
import { IconTrendingUp, IconTrendingDown, IconMinus } from "@tabler/icons-react"
import { reportService } from "@/service/reportService"

export default function PoStats() {
  const [stats, setStats] = useState({
    thisMonthCount: 0,
    lastMonthCount: 0,
    growthRate: 0,
    trend: "neutral", 
    hasPriorData: true,
  })
  const [isLoading, setIsLoading] = useState(true)

  const fetchStats = useCallback(async () => {
    try {
      setIsLoading(true)

      const now = new Date()
      const startOfThisMonth = new Date(now.getFullYear(), now.getMonth(), 1)
      const endOfThisMonth = now

      const startOfLastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1)
      const endOfLastMonth = new Date(now.getFullYear(), now.getMonth(), 0, 23, 59, 59, 999)

      const [thisMonthRes, lastMonthRes] = await Promise.all([
        reportService.getPurchaseOrderSummaryByStatus({
          from_date: startOfThisMonth.toISOString(),
          to_date: endOfThisMonth.toISOString(),
        }),
        reportService.getPurchaseOrderSummaryByStatus({
          from_date: startOfLastMonth.toISOString(),
          to_date: endOfLastMonth.toISOString(),
        }),
      ])

      const thisMonthCompleted = thisMonthRes.data?.find((item) => item.status === "COMPLETED")?.count || 0
      const lastMonthCompleted = lastMonthRes.data?.find((item) => item.status === "COMPLETED")?.count || 0

      let growthRate = 0
      let hasPriorData = true
      if (lastMonthCompleted === 0) {
        hasPriorData = false
        if (thisMonthCompleted > 0) growthRate = 100
      } else {
        growthRate = ((thisMonthCompleted - lastMonthCompleted) / lastMonthCompleted) * 100
      }

      let trend = "neutral"
      if (growthRate > 0) trend = "up"
      else if (growthRate < 0) trend = "down"

      setStats({
        thisMonthCount: thisMonthCompleted,
        lastMonthCount: lastMonthCompleted,
        growthRate: Math.abs(growthRate).toFixed(1),
        trend,
        hasPriorData,
      })
    } catch (error) {
      console.error("Failed to fetch PO stats", error)
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchStats()
  }, [fetchStats])

  if (isLoading) {
    return (
      <div className="flex animate-pulse">
        <div className="flex flex-col gap-1.5 w-32 mt-4">
          <div className="h-3 w-24 bg-zinc-200 dark:bg-zinc-700 rounded"></div>
          <div className="flex items-center gap-2">
            <div className="h-6 w-12 bg-zinc-200 dark:bg-zinc-700 rounded"></div>
            <div className="h-4 w-10 bg-zinc-200 dark:bg-zinc-700 rounded"></div>
          </div>
          <div className="h-1 w-full bg-zinc-200 dark:bg-zinc-700 rounded mt-1"></div>
        </div>
      </div>
    )
  }

  const progressBarWidth = stats.growthRate === "0.0" ? "100%" : `${Math.min(Number(stats.growthRate), 100)}%`

  return (
    <div className="flex mt-4">
      <div className="flex flex-col gap-1 min-w-[140px]">
        <span className="text-[11px] font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-widest">
          Purchase Order Trend
        </span>
        <div className="flex items-baseline gap-2 mt-0.5">
          <span className="text-2xl font-semibold text-zinc-800 dark:text-zinc-100">
            {stats.thisMonthCount.toLocaleString()}
          </span>
          <div
            className={`flex items-center text-sm font-medium ${
              !stats.hasPriorData
                ? "text-zinc-500 dark:text-zinc-400"
                : stats.trend === "up"
                ? "text-emerald-500"
                : stats.trend === "down"
                ? "text-red-500"
                : "text-zinc-400"
            }`}
          >
            {!stats.hasPriorData ? (
              <span className="text-xs bg-zinc-100 dark:bg-zinc-700/50 px-2 py-0.5 rounded-full ml-1">No prior data</span>
            ) : (
              <>
                {stats.trend === "up" ? "+" : stats.trend === "down" ? "-" : ""}
                {stats.growthRate}%
                {stats.trend === "up" && <IconTrendingUp size={16} className="ml-0.5 stroke-2" />}
                {stats.trend === "down" && <IconTrendingDown size={16} className="ml-0.5 stroke-2" />}
                {stats.trend === "neutral" && <IconMinus size={16} className="ml-0.5 stroke-2" />}
              </>
            )}
          </div>
        </div>
        {/* Progress Bar indicator */}
        <div className="w-full h-[3px] bg-zinc-200 dark:bg-zinc-700 rounded-full mt-1.5 overflow-hidden">
          <div 
            className={`h-full rounded-full ${
              !stats.hasPriorData ? "bg-zinc-300 dark:bg-zinc-600" : stats.trend === "down" ? "bg-red-500" : stats.trend === "up" ? "bg-emerald-500" : "bg-zinc-400"
            }`} 
            style={{ width: !stats.hasPriorData || stats.trend === "neutral" ? "100%" : progressBarWidth }} 
          />
        </div>
      </div>
    </div>
  )
}
