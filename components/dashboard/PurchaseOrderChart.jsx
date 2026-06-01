"use client"

import { useMemo } from "react"
import { Label, Pie, PieChart } from "recharts"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { usePurchaseOrderStatus } from "@/hooks/useDashboard"

const STATUS_CONFIG = {
  CREATED: {
    label: "Created",
    color: "#082f49",
  },

  PROCESSED: {
    label: "Processed",
    color: "#0369a1",
  },

  PARTIAL_RECEIVED: {
    label: "Partial Received",
    color: "#0284c7",
  },

  COMPLETED: {
    label: "Completed",
    color: "#0ea5e9",
  },

  CLOSED: {
    label: "Closed",
    color: "#38bdf8",
  },
}

export default function PurchaseOrderChart() {
  const { data } = usePurchaseOrderStatus();

  const chartData = useMemo(() => {
    const actualData = Array.isArray(data) ? data : data?.data;
    if (!actualData || !Array.isArray(actualData)) return [];
    return actualData.map((item) => ({
      status: item.status,
      count: item.count,
      fill: STATUS_CONFIG[item.status]?.color || "var(--chart-1)",
    }));
  }, [data]);

  const totalPO = useMemo(() => {
    return chartData.reduce((acc, curr) => acc + curr.count, 0)
  }, [chartData])

  if (chartData.length === 0 || totalPO === 0) {
    return (
      <div className="flex flex-col gap-4 h-full">
        <div className="flex flex-col items-start">
          <h2 className="text-md font-medium text-zinc-700 dark:text-zinc-200">
            Purchase Order Status
          </h2>
          <span className="text-xs text-zinc-400 dark:text-zinc-500">
            This month
          </span>
        </div>
        <div className="flex-1 flex items-center justify-center">
          <p className="text-sm text-zinc-400 dark:text-zinc-500">
            No data available
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-4 h-full">
      <div className="flex flex-col items-start">
        <h2 className="text-md font-medium text-zinc-700 dark:text-zinc-200">
          Purchase Order Status
        </h2>
        <span className="text-xs text-zinc-400 dark:text-zinc-500">
          This month
        </span>
      </div>

      <div className="flex-1 flex items-center justify-center">
        <ChartContainer
          config={STATUS_CONFIG}
          className="mx-auto h-[160px] w-full max-w-[220px]"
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
              innerRadius={40}
              outerRadius={80}
              strokeWidth={2}
              stroke="var(--color-zinc-50, #fafafa)"
               activeOuterRadius={100}
               activeIndex={chartData.reduce(
              (maxIndex, item, index, arr) =>
                item.count > arr[maxIndex].count
                  ? index
                  : maxIndex,
              0
            )}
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
