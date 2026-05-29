import React from "react";

export function ItemStatsSkeleton() {
  return (
    <div className="flex flex-wrap gap-8 mt-4 animate-pulse">
      <div className="flex flex-col gap-1 min-w-[140px]">
        <div className="h-4 w-24 bg-zinc-200 dark:bg-zinc-700 rounded"></div>
        <div className="flex items-baseline gap-2 mt-0.5">
          <div className="h-8 w-16 bg-zinc-200 dark:bg-zinc-700 rounded"></div>
          <div className="h-4 w-12 bg-zinc-200 dark:bg-zinc-700 rounded"></div>
        </div>
        <div className="w-full h-[3px] bg-zinc-200 dark:bg-zinc-700 rounded-full mt-1.5 overflow-hidden"></div>
      </div>
      <div className="flex flex-col gap-1 min-w-[140px]">
        <div className="h-4 w-32 bg-zinc-200 dark:bg-zinc-700 rounded"></div>
        <div className="flex items-baseline gap-2 mt-0.5">
          <div className="h-8 w-16 bg-zinc-200 dark:bg-zinc-700 rounded"></div>
          <div className="h-4 w-12 bg-zinc-200 dark:bg-zinc-700 rounded"></div>
        </div>
        <div className="w-full h-[3px] bg-zinc-200 dark:bg-zinc-700 rounded-full mt-1.5 overflow-hidden"></div>
      </div>
    </div>
  );
}

export function OverallSummarySkeleton() {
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
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="flex items-center gap-3 animate-pulse">
            <div className="w-10 h-10 bg-zinc-200 dark:bg-zinc-700 rounded-lg shrink-0" />
            <div className="flex flex-col">
              <div className="h-5 w-8 bg-zinc-200 dark:bg-zinc-700 rounded mb-1" />
              <div className="h-3 w-16 bg-zinc-200 dark:bg-zinc-700 rounded" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function RecentActivitySkeleton() {
  return (
    <div className="flex flex-col gap-4 h-full">
      <div className="flex flex-col items-start">
        <h2 className="text-md font-medium text-zinc-700 dark:text-zinc-200">
          Recent Activity
        </h2>
        <span className="text-xs text-zinc-400 dark:text-zinc-500">
          Latest actions
        </span>
      </div>
      <div className="flex-1 flex flex-col gap-3 overflow-hidden mt-2">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="flex items-center gap-3 animate-pulse">
            <div className="w-8 h-8 rounded-full bg-zinc-200 dark:bg-zinc-700 shrink-0" />
            <div className="flex flex-col gap-1 w-full">
              <div className="h-3 w-3/4 bg-zinc-200 dark:bg-zinc-700 rounded" />
              <div className="h-2 w-1/4 bg-zinc-200 dark:bg-zinc-700 rounded" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ItemInOutChartSkeleton() {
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
      <div className="flex-1 flex items-center justify-center -mt-8">
        <div className="w-[180px] h-[90px] bg-zinc-200 dark:bg-zinc-700 rounded-t-full animate-pulse"></div>
      </div>
      <div className="flex flex-col items-center gap-2 pt-2">
        <div className="h-4 w-40 bg-zinc-200 dark:bg-zinc-700 rounded animate-pulse"></div>
        <div className="h-3 w-48 bg-zinc-200 dark:bg-zinc-700 rounded animate-pulse"></div>
      </div>
    </div>
  );
}

export function UsedItemChartSkeleton() {
  return (
    <div className="flex flex-col gap-4 h-full">
      <div className="flex items-center justify-between">
        <div className="flex flex-col items-start">
          <h2 className="text-md font-medium text-zinc-700 dark:text-zinc-200">
            Used Item
          </h2>
          <span className="text-xs text-zinc-400 dark:text-zinc-500 opacity-50">
            Loading...
          </span>
        </div>
      </div>
      <div className="flex-1 flex items-center justify-center min-h-[120px]">
        <div className="w-full h-full min-h-[120px] bg-zinc-200 dark:bg-zinc-700 rounded animate-pulse" />
      </div>
    </div>
  );
}

export function UsedItemReasonBarChartSkeleton() {
  return (
    <div className="flex flex-col gap-4 h-full">
      <div className="flex flex-col items-start">
        <h2 className="text-md font-medium text-zinc-700 dark:text-zinc-200">
          Used Item Reasons
        </h2>
        <span className="text-xs text-zinc-400 dark:text-zinc-500 opacity-50">
          Loading...
        </span>
      </div>
      <div className="flex-1 flex items-center justify-center min-h-[120px]">
        <div className="w-full h-full min-h-[120px] bg-zinc-200 dark:bg-zinc-700 rounded animate-pulse" />
      </div>
    </div>
  );
}

export function PurchaseOrderChartSkeleton() {
  return (
    <div className="flex flex-col gap-4 h-full">
      <div className="flex flex-col items-start">
        <h2 className="text-md font-medium text-zinc-700 dark:text-zinc-200">
          Purchase Order Status
        </h2>
        <span className="text-xs text-zinc-400 dark:text-zinc-500 opacity-50">
          Loading...
        </span>
      </div>
      <div className="flex-1 flex items-center justify-center min-h-[120px]">
        <div className="w-40 h-40 bg-zinc-200 dark:bg-zinc-700 rounded-full animate-pulse" />
      </div>
    </div>
  );
}

export function PurchaseOrderAreaChartSkeleton() {
  return (
    <div className="flex flex-col gap-4 h-full">
      <div className="flex items-start justify-between">
        <div className="flex flex-col">
          <h2 className="text-md font-medium text-zinc-700 dark:text-zinc-200">
            Completed Purchase Orders
          </h2>
          <span className="text-xs text-zinc-400 dark:text-zinc-500 opacity-50">
            Loading...
          </span>
        </div>
      </div>
      <div className="flex-1 flex items-center justify-center min-h-[120px]">
        <div className="w-full h-full min-h-[120px] bg-zinc-200 dark:bg-zinc-700 rounded animate-pulse" />
      </div>
    </div>
  );
}

export function DecisionSupportSystemSkeleton() {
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
      <div className="flex-1 flex flex-col gap-3 overflow-hidden mt-2">
        {[1, 2, 3].map((i) => (
          <div key={i} className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 p-3 border border-zinc-200 dark:border-zinc-700/50 rounded-lg animate-pulse">
            <div className="flex items-center gap-3 w-full md:w-auto">
              <div className="w-10 h-10 rounded-lg bg-zinc-200 dark:bg-zinc-700 shrink-0" />
              <div className="flex flex-col gap-2 min-w-0">
                <div className="h-3 w-32 bg-zinc-200 dark:bg-zinc-700 rounded" />
                <div className="h-2 w-20 bg-zinc-200 dark:bg-zinc-700 rounded" />
              </div>
            </div>
            <div className="flex items-center justify-between w-full md:w-auto gap-4 md:gap-5 mt-2 md:mt-0 pl-13 md:pl-0">
               <div className="flex flex-col items-start md:items-end gap-1.5 min-w-[60px]">
                 <div className="h-2 w-12 bg-zinc-200 dark:bg-zinc-700 rounded" />
                 <div className="h-3 w-8 bg-zinc-200 dark:bg-zinc-700 rounded" />
               </div>
               <div className="flex flex-col items-start md:items-end gap-1.5 min-w-[60px]">
                 <div className="h-2 w-8 bg-zinc-200 dark:bg-zinc-700 rounded" />
                 <div className="h-3 w-8 bg-zinc-200 dark:bg-zinc-700 rounded" />
               </div>
               <div className="flex flex-col items-start md:items-end gap-1.5 min-w-[80px]">
                 <div className="h-2 w-16 bg-zinc-200 dark:bg-zinc-700 rounded" />
                 <div className="h-3 w-12 bg-zinc-200 dark:bg-zinc-700 rounded" />
               </div>
               <div className="flex flex-col items-start md:items-end gap-1.5 min-w-[70px]">
                 <div className="h-2 w-14 bg-zinc-200 dark:bg-zinc-700 rounded" />
                 <div className="h-3 w-10 bg-zinc-200 dark:bg-zinc-700 rounded" />
               </div>
               <div className="h-6 w-14 bg-zinc-200 dark:bg-zinc-700 rounded min-w-[60px]" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
