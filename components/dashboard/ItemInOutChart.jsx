"use client"

import { Pie, PieChart, Label } from "recharts"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { useItemInOutQuantity } from "@/hooks/useDashboard"

const chartConfig = {
  in: {
    label: "Item In",
    color: "#0284c7", 
  },
  out: {
    label: "Item Out",
    color: "#7dd3fc", 
  },
}

export default function ItemInOutChart() {
  const { data: result } = useItemInOutQuantity();
  
  const totalIn = result?.total_in || 0;
  const totalOut = result?.total_out || 0;
  const total = totalIn + totalOut;
  let dominantText = "0%";
  let dominantLabel = "Not Available";
  let dominantColor = "fill-zinc-500";

  if (total > 0) {
    if (totalIn >= totalOut) {
      dominantText = `${Math.round((totalIn / total) * 100)}%`;
      dominantLabel = "Dominan: In";
      dominantColor = "fill-zinc-700 dark:fill-zinc-300";
    } else {
      dominantText = `${Math.round((totalOut / total) * 100)}%`;
      dominantLabel = "Dominan: Out";
      dominantColor = "fill-zinc-700 dark:fill-zinc-300";
    }
  }

  const chartData = [
    { name: "in", value: totalIn, fill: "var(--color-in)" },
    { name: "out", value: totalOut, fill: "var(--color-out)" },
  ]

  const hasData = total > 0;

  return (
    <div className="flex flex-col h-full w-full justify-between">
      <div className="flex flex-col items-start">
        <h2 className="text-md font-medium text-zinc-700 dark:text-zinc-200">
          Item In & Out
        </h2>
        <span className="text-xs text-zinc-400 dark:text-zinc-500">
          This Month
        </span>
      </div>

      <div className="flex-1 pb-0 flex items-center justify-center -mt-8 relative">
        {!hasData ? (
          <div className="flex-1 flex items-center justify-center h-full mt-8">
            <p className="text-sm text-zinc-400 dark:text-zinc-500">
              No data available
            </p>
          </div>
        ) : (
          <ChartContainer
            config={chartConfig}
            className="mx-auto aspect-2/1 w-full max-w-[220px]"
          >
            <PieChart>
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent hideLabel />}
              />
              <Pie
                data={chartData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="100%"
                innerRadius={70}
                outerRadius={90}
                startAngle={180}
                endAngle={0}
                paddingAngle={2}
                cornerRadius={5}
                stroke="none"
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
                            y={(viewBox.cy || 0) - [-25]}
                            className={`${dominantColor} text-2xl font-bold`}
                          >
                            {dominantText}
                          </tspan>
                          <tspan
                            x={viewBox.cx}
                            y={(viewBox.cy || 0) - [-45]}
                            className="fill-zinc-500 dark:fill-zinc-400 text-xs"
                          >
                            {dominantLabel}
                          </tspan>
                        </text>
                      )
                    }
                  }}
                />
              </Pie>
            </PieChart>
          </ChartContainer>
        )}
      </div>
      
      <div className="flex flex-col items-center gap-1.5 text-sm pt-2">
        <div className="flex items-center gap-3 font-medium leading-none text-zinc-700 dark:text-zinc-200">
           <div className="flex items-center gap-1.5">
             <div className="w-2 h-2 rounded-full bg-sky-600"></div>
             Item In: {totalIn.toLocaleString()}
           </div>
           <span className="text-zinc-300 dark:text-zinc-600">|</span>
           <div className="flex items-center gap-1.5">
             <div className="w-2 h-2 rounded-full bg-sky-300"></div>
             Item Out: {totalOut.toLocaleString()}
           </div>
        </div>
       
      </div>
    </div>
  )
}
