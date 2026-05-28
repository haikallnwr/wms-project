"use client"

import { useState } from "react"
import { CartesianGrid, Line, LineChart, XAxis, YAxis, LabelList } from "recharts"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { useUsedItemTrend } from "@/hooks/useDashboard"
import { IconChevronDown } from "@tabler/icons-react"

const REASON_LABELS = {
  ALL: "All Reasons",
  HUMAN_ERROR_PLUS: "Human Error Plus",
  HUMAN_ERROR_MINUS: "Human Error Minus",
  PENGGUNAAN: "Item Usage",
  PENAMBAHAN: "Stock Addition",
}

const chartConfig = {
  total_qty: {
    label: "Total Used",
    color: "#0284c7",
  },
}

export default function UsedItemChart() {
  const [selectedReason, setSelectedReason] = useState("ALL")
  const [dropdownOpen, setDropdownOpen] = useState(false)

  const { data: result } = useUsedItemTrend(selectedReason);
  const chartData = result?.data || [];
  const reasons = result?.reasons || [];

  const hasData = chartData.some(item => item.total_qty > 0)

 
   const dateRangeLabel =
    chartData.length > 0
      ? `${chartData[0].month} - ${
          chartData[chartData.length - 1].month
        } ${new Date().getFullYear()}`
      : "Last 6 Months";

  return (
    <div className="flex flex-col gap-4 h-full">

      <div className="flex items-start justify-between">
        <div className="flex flex-col">
          <h2 className="text-md font-medium text-zinc-700 dark:text-zinc-200">
            Used Item
          </h2>
          <span className="text-xs text-zinc-400 dark:text-zinc-500">
            {dateRangeLabel}
          </span>
        </div>

    
        {/* Reason Filter Dropdown */}
        <div className="relative">
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="py-1 px-2 text-sm text-zinc-500 bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-700/50 dark:text-zinc-300 dark:hover:bg-zinc-700 border border-zinc-300 dark:border-zinc-600 transition-colors rounded-lg flex items-center gap-2 cursor-pointer"
          >
            {REASON_LABELS[selectedReason] || selectedReason}
            <IconChevronDown size={12} className={`transition-transform ${dropdownOpen ? "rotate-180" : ""}`} />
          </button>
          
          <div className={`fixed inset-0 z-10 ${dropdownOpen ? "block" : "hidden"}`} onClick={() => setDropdownOpen(false)} />
          
          <div className={`absolute right-0 top-full mt-1 z-20 min-w-[160px] rounded-lg border border-zinc-200 dark:border-zinc-700/50 bg-white dark:bg-zinc-800 shadow-lg py-1 transition-all duration-200 ease-in-out origin-top ${dropdownOpen ? "opacity-100 scale-100 translate-y-0 visible" : "opacity-0 scale-95 -translate-y-2 invisible"}`}>
            <button
              onClick={() => { setSelectedReason("ALL"); setDropdownOpen(false) }}
              className={`w-full text-left px-3 py-1.5 text-xs cursor-pointer transition-colors ${
                selectedReason === "ALL"
                  ? "bg-zinc-200 dark:bg-zinc-600 text-zinc-600 dark:text-zinc-300 font-medium"
                  : "text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-600"
              }`}
            >
              All Reasons
            </button>
            {reasons.map(reason => (
              <button
                key={reason}
                onClick={() => { setSelectedReason(reason); setDropdownOpen(false) }}
                className={`w-full text-left px-3 py-1.5 text-xs cursor-pointer transition-colors ${
                  selectedReason === reason
                    ? "bg-zinc-200 dark:bg-zinc-600/30 text-zinc-600 dark:text-zinc-300 font-medium"
                    : "text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-600"
                }`}
              >
                {REASON_LABELS[reason] || reason}
              </button>
            ))}
          </div>
        </div>
      </div>


      {!hasData ? (
        <div className="flex-1 flex items-center justify-center min-h-[120px]">
          <p className="text-sm text-zinc-400 dark:text-zinc-500">
            No usage data available
          </p>
        </div>
      ) : (
        <div className="flex-1 h-40">
          <ChartContainer config={chartConfig} className="w-full h-full">
            <LineChart
              accessibilityLayer
              data={chartData}
              margin={{ top: 20, left: 12, right: 12, bottom: 0 }}
            >
              <CartesianGrid vertical={false} strokeDasharray="3 3" className="stroke-zinc-400 dark:stroke-zinc-800" />
              <XAxis
                dataKey="month"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                className="text-xs fill-zinc-500 dark:fill-zinc-400"
              />
              <YAxis
                tickLine={false}
                axisLine={false}
                tickMargin={4}
                width={30}
                className="text-xs fill-zinc-500 dark:fill-zinc-400"
              />
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent indicator="line" />}
              />
              <Line
                dataKey="total_qty"
                type="monotone"
                stroke="#0284c7"
                strokeWidth={2}
                dot={{
                  fill: "#0284c7",
                  r: 3,
                }}
                activeDot={{
                  r: 5,
                }}
              >
                <LabelList
                  position="top"
                  offset={10}
                  className="fill-zinc-600 dark:fill-zinc-300"
                  fontSize={11}
                />
              </Line>
            </LineChart>
          </ChartContainer>
        </div>
      )}
    </div>
  )
}
