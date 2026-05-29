"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  LabelList,
  XAxis,
  YAxis,
} from "recharts";

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

import { useUsedItemReasonSummary } from "@/hooks/useDashboard";

const REASON_CONFIG = {
  HUMAN_ERROR_PLUS: {
    label: "Human Error Plus",
  },
  HUMAN_ERROR_MINUS: {
    label: "Human Error Minus",
  },
  PENGGUNAAN: {
    label: "Item Usage",
  },
  PENAMBAHAN: {
    label: "Stock Addition",
  },
};

export default function UsedItemReasonBarChart() {
  const { data: response } = useUsedItemReasonSummary();

  const rawData = response?.data || [];
  const chartData = rawData.map((item) => ({
    reason:
      REASON_CONFIG[item.reason]?.label ||
      item.reason,
    rawReason: item.reason,
    count: item.count,
  })).sort((a, b) => b.count - a.count);

  if (chartData.length === 0) {
    return (
      <div className="flex flex-col gap-4 h-full">
        <h2 className="text-md font-medium text-zinc-700 dark:text-zinc-200">
          Used Item Reasons
        </h2>

        <div className="flex-1 flex items-center justify-center">
          <p className="text-sm text-zinc-400 dark:text-zinc-500">
            No data available
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 h-full">
      <div className="flex flex-col items-start">
        <h2 className="text-md font-medium text-zinc-700 dark:text-zinc-200">
          Used Item Reasons
        </h2>

        <span className="text-xs text-zinc-400 dark:text-zinc-500">
          This month
        </span>
      </div>

      <div className="flex-1 h-48 w-full -ml-4">
        <ChartContainer
          config={REASON_CONFIG}
          className="w-full h-full"
        >
          <BarChart
            accessibilityLayer
            data={chartData}
            layout="vertical"
            margin={{
              top: 0,
              right: 0,
              left: 18,
              bottom: 0,
            }}
            barCategoryGap={12}
          >
            <CartesianGrid
              horizontal={false}
              vertical={true}
              strokeDasharray="3 3"
              className="stroke-zinc-400 dark:stroke-zinc-600"
            />

            <YAxis
              dataKey="reason"
              type="category"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              className="text-xs fill-zinc-500 dark:fill-zinc-400"
            />

            <XAxis
              dataKey="count"
              type="number"
              hide
            />

            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />

            <Bar
              dataKey="count"
              fill="#0369a1"
              radius={6}
            >
              <LabelList
                dataKey="count"
                position="insideRight"
                offset={12}
                className="fill-white font-medium"
                fontSize={12}
              />
            </Bar>
          </BarChart>
        </ChartContainer>
      </div>
    </div>
  );
}