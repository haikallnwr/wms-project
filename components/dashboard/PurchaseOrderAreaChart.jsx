"use client";

import { useMemo } from "react";
import {
  TrendingUp,
  TrendingDown,
  Loader2,
} from "lucide-react";

import {
  Area,
  AreaChart,
  CartesianGrid,
  XAxis,
  YAxis,
} from "recharts";

import { usePOTrend } from "@/hooks/useDashboard";

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

const chartConfig = {
  total_po: {
    label: "Total PO",
    color: "#0284c7",
  },
};

export default function PurchaseOrderAreaChart() {
  const { data: responseData } = usePOTrend();
  const chartData = responseData?.data || [];

  const trend = useMemo(() => {
    if (chartData.length >= 2) {
      const currentMonth = chartData[chartData.length - 1].total_po;
      const previousMonth = chartData[chartData.length - 2].total_po;

      if (previousMonth === 0) {
        return {
          percentage: currentMonth > 0 ? 100 : 0,
          isUp: currentMonth >= 0,
        };
      } else {
        const diff = currentMonth - previousMonth;
        const percentage = (diff / previousMonth) * 100;

        return {
          percentage: Math.abs(percentage),
          isUp: percentage >= 0,
        };
      }
    }
    return { percentage: 0, isUp: true };
  }, [chartData]);

  const dateRangeLabel =
    chartData.length > 0
      ? `${chartData[0].month} - ${
          chartData[chartData.length - 1].month
        } ${new Date().getFullYear()}`
      : "Last 6 Months";

  const hasData = chartData.some(item => item.total_po > 0);

  return (
    <div className="flex flex-col gap-4 h-full">
      
      <div className="flex items-start justify-between">
        <div className="flex flex-col">
          <h2 className="text-md font-medium text-zinc-700 dark:text-zinc-200">
            Completed Purchase Orders
          </h2>

          <span className="text-xs text-zinc-400 dark:text-zinc-500">
            {dateRangeLabel}
          </span>
        </div>

      </div>


      <div className="relative flex-1 h-40 w-full">
        {!hasData ? (
          <div className="absolute inset-0 flex items-center justify-center text-sm text-zinc-400 dark:text-zinc-500">
            No data available
          </div>
        ) : (
          <ChartContainer
            config={chartConfig}
            className="h-full w-full"
          >
            <AreaChart
              accessibilityLayer
              data={chartData}
              margin={{
                left: 12,
                right: 12,
                top: 0,
                bottom: 0,
              }}
            >
              <defs>
                <linearGradient
                  id="fillPO"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop
                    offset="5%"
                    stopColor="var(--color-total_po)"
                    stopOpacity={0.4}
                  />

                  <stop
                    offset="95%"
                    stopColor="var(--color-total_po)"
                    stopOpacity={0}
                  />
                </linearGradient>
              </defs>

              <CartesianGrid
                vertical={false}
                strokeDasharray="3 3"
                className="stroke-zinc-400 dark:stroke-zinc-600"
              />

              <XAxis
                dataKey="month"
                tickLine={false}
                axisLine={false}
                interval={0}
                tickMargin={10}
                tickFormatter={(value) =>
                  value.slice(0, 3)
                }
                className="fill-zinc-500 text-xs"
              />

              <YAxis
                hide
                domain={[
                  (dataMin) => dataMin * 0.9,
                  (dataMax) => dataMax * 1.05,
                ]}
              />

              <ChartTooltip
                cursor={false}
                content={
                  <ChartTooltipContent indicator="line" />
                }
              />

              <Area
                type="monotone"
                dataKey="total_po"
                stroke="var(--color-total_po)"
                strokeWidth={3}
                fill="url(#fillPO)"
                activeDot={{
                  r: 5,
                }}
              />
            </AreaChart>
          </ChartContainer>
        )}
      </div>
    </div>
  );
}