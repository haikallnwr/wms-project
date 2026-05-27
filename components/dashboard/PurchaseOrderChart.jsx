"use client"

import { useMemo, useState, useEffect, useCallback } from "react"
import { Label, Pie, PieChart } from "recharts"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { reportService } from "@/service/reportService"

const STATUS_CONFIG = {
  CREATED: {
    label: "Created",
    color: "#0369a1",
  },
  PROCESSED: {
    label: "Processed",
    color: "#0284c7",
  },
  PARTIAL_RECEIVED: {
    label: "Partial Received",
    color: "#38bdf8",
  },
  COMPLETED: {
    label: "Completed",
    color: "#7dd3fc",
  },
  CLOSED: {
    label: "Closed",
    color: "#082f49",
  },
}

export default function PurchaseOrderChart() {
  const [chartData, setChartData] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchData = useCallback(async () => {
    try {
      setIsLoading(true)
      setError(null)

      const now = new Date()
      const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1)

      const body = {
        from_date: startOfMonth.toISOString(),
        to_date: now.toISOString(),
      }

      const response = await reportService.getPurchaseOrderSummaryByStatus(body)
      const data = response.data

      const formatted = data.map((item) => ({
        status: item.status,
        count: item.count,
        fill: STATUS_CONFIG[item.status]?.color || "var(--chart-1)",
      }))

      setChartData(formatted)
    } catch (err) {
      setError("Failed to load PO status data")
      setChartData([])
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  const totalPO = useMemo(() => {
    return chartData.reduce((acc, curr) => acc + curr.count, 0)
  }, [chartData])

  if (isLoading) {
    return (
      <div className="flex flex-col gap-3 h-full">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-medium text-zinc-700 dark:text-zinc-200">
            Purchase Order Status
          </h2>
        </div>
        <div className="flex-1 flex items-center justify-center">
          <div className="relative w-40 h-40">
            <div className="absolute inset-0 rounded-full border-16 border-zinc-200 dark:border-zinc-700 animate-pulse" />
            <div className="absolute inset-6 rounded-full bg-zinc-100 dark:bg-zinc-800 animate-pulse" />
          </div>
        </div>
        <div className="flex flex-wrap gap-3 justify-center">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-sm bg-zinc-200 dark:bg-zinc-700 animate-pulse" />
              <div className="w-12 h-3 rounded bg-zinc-200 dark:bg-zinc-700 animate-pulse" />
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex flex-col gap-3 h-full">
        <h2 className="text-sm font-medium text-zinc-700 dark:text-zinc-200">
          Purchase Order Status
        </h2>
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <p className="text-sm text-zinc-500 dark:text-zinc-400">{error}</p>
            <button
              onClick={fetchData}
              className="mt-2 text-xs text-blue-500 hover:text-blue-600 dark:text-blue-400 dark:hover:text-blue-300 underline cursor-pointer"
            >
              Try again
            </button>
          </div>
        </div>
      </div>
    )
  }

  if (chartData.length === 0) {
    return (
      <div className="flex flex-col gap-3 h-full">
        <h2 className="text-sm font-medium text-zinc-700 dark:text-zinc-200">
          Purchase Order Status
        </h2>
        <div className="flex-1 flex items-center justify-center">
          <p className="text-sm text-zinc-400 dark:text-zinc-500">
            No Purchase Order data available
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-3 h-full">
      <div className="flex items-center justify-between">
        <h2 className="text-md font-medium text-zinc-700 dark:text-zinc-200">
          Purchase Order Status
        </h2>
        <span className="text-sm text-zinc-400 dark:text-zinc-500">
          This month
        </span>
      </div>

      <div className="flex-1 flex items-center justify-center">
        <ChartContainer
          config={STATUS_CONFIG}
          className="mx-auto aspect-square w-full max-w-[220px]"
        >
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={
                <ChartTooltipContent
                  nameKey="status"
                  hideLabel
                />
              }
            />
            <Pie
              data={chartData}
              dataKey="count"
              nameKey="status"
              innerRadius={45}
              outerRadius={85}
              strokeWidth={2}
              stroke="var(--color-zinc-50, #fafafa)"
              className="dark:[&_.recharts-sector]:stroke-zinc-800"
              paddingAngle={2}
            >
              <Label
                content={({ viewBox }) => {
                  if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                    return (
                      <text
                        x={viewBox.cx}
                        y={viewBox.cy}
                        textAnchor="middle"
                        dominantBaseline="middle"
                      >
                        <tspan
                          x={viewBox.cx}
                          y={viewBox.cy}
                          className="fill-zinc-800 dark:fill-zinc-100 text-2xl font-bold"
                        >
                          {totalPO.toLocaleString()}
                        </tspan>
                        <tspan
                          x={viewBox.cx}
                          y={(viewBox.cy || 0) + 20}
                          className="fill-zinc-500 dark:fill-zinc-400 text-xs"
                        >
                          Total PO
                        </tspan>
                      </text>
                    )
                  }
                }}
              />
            </Pie>
          </PieChart>
        </ChartContainer>
      </div>

      <div className="flex flex-wrap gap-x-4 gap-y-1.5 justify-center">
        {chartData.map((entry) => (
          <div key={entry.status} className="flex items-center gap-1.5">
            <span
              className="w-2.5 h-2.5 rounded-sm shrink-0"
              style={{ backgroundColor: entry.fill }}
            />
            <span className="text-xs text-zinc-600 dark:text-zinc-400">
              {STATUS_CONFIG[entry.status]?.label || entry.status}
            </span>
            <span className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
              {entry.count}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
