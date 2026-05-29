"use client";

import Image from "next/image";
import { useSession } from "next-auth/react";
import { 
  ItemStats,
  OverallSummaryCard,
  PurchaseOrderChart,
  PurchaseOrderAreaChart,
  UsedItemReasonBarChart,
  UsedItemChart,
  RecentActivityCard,
  ItemInOutChart,
  DecisionSupportSystemCard
} from "@/components/dashboard/DashboardWidgets";
import { 
  ItemStatsSkeleton,
  OverallSummarySkeleton,
  RecentActivitySkeleton,
  UsedItemChartSkeleton,
  UsedItemReasonBarChartSkeleton,
  PurchaseOrderChartSkeleton,
  PurchaseOrderAreaChartSkeleton,
  ItemInOutChartSkeleton,
  DecisionSupportSystemSkeleton
} from "@/components/skeleton/DashboardSkeletons";
import { useDashboardLoading } from "@/hooks/useDashboard";

export default function Home() {
  const { data: clientSession, status } = useSession();
  const user = clientSession?.user;
  const isLoadingSession = status === "loading";
  const isDashboardLoading = useDashboardLoading();

  const showSkeleton = isLoadingSession || isDashboardLoading;

  return (
    <div className="mb-10">
      <div className="flex flex-col md:flex-row justify-between md:items-end gap-2 py-8">
        <div className="flex flex-col">
          <h1 className="font-medium text-xl text-zinc-700 dark:text-zinc-200">Dashboard</h1>
          <p className="text-md">Overview statistics</p>
        </div>
      </div>
      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-12 md:col-span-6 h-[250px] border rounded-xl p-6 flex flex-col  md:flex-row items-center justify-between bg-zinc-50 border-zinc-300 dark:border-zinc-700 dark:bg-zinc-800">
          <div className="flex flex-col gap-12">
            <div>
              {showSkeleton ? (
                <>
                  <div className="h-7 w-48 bg-zinc-200 dark:bg-zinc-700 rounded animate-pulse"></div>
                  <div className="h-5 w-64 bg-zinc-200 dark:bg-zinc-700 rounded animate-pulse mt-1"></div>
                </>
              ) : (
                <>
                  <h1 className="text-xl font-medium text-zinc-700 dark:text-zinc-200">Welcome Back, {user?.name?.split(" ")[0]}</h1>
                  <p className="dark:text-zinc-400 text-sm">What would you like to manage today?</p>
                </>
              )}
            </div>
            <div>
              {showSkeleton ? <ItemStatsSkeleton /> : <ItemStats />}
            </div>
          </div>
          <div className="mr-8 flex items-center justify-center">
            {showSkeleton ? (
              <div className="w-[220px] h-[138px] bg-zinc-200 dark:bg-zinc-700 rounded-xl animate-pulse"></div>
            ) : (
              <Image src={"/asset-illustrasi-wms.svg"} alt="robot" width={200} height={200} priority className="w-[220px] h-auto"/>
            )}
          </div>
        </div>
        <div className="col-span-12 md:col-span-3 h-[250px] border rounded-xl p-6 bg-zinc-50 border-zinc-300 dark:border-zinc-700 dark:bg-zinc-800">
          {showSkeleton ? <OverallSummarySkeleton /> : <OverallSummaryCard />}
        </div>
        <div className="col-span-12 md:col-span-3 h-[250px] border rounded-xl p-6 bg-zinc-50 border-zinc-300 dark:border-zinc-700 dark:bg-zinc-800">
          {showSkeleton ? <ItemInOutChartSkeleton /> : <ItemInOutChart />}
        </div>

        <div className="col-span-12 md:col-span-3 h-[316px] border rounded-xl p-6 bg-zinc-50 border-zinc-300 dark:border-zinc-700 dark:bg-zinc-800">
          {showSkeleton ? <PurchaseOrderChartSkeleton /> : <PurchaseOrderChart />}
        </div>
        <div className="col-span-12 md:col-span-6 h-[316px] border rounded-xl p-6 bg-zinc-50 border-zinc-300 dark:border-zinc-700 dark:bg-zinc-800">
          {showSkeleton ? <PurchaseOrderAreaChartSkeleton /> : <PurchaseOrderAreaChart />}
        </div>
         <div className="col-span-12 md:col-span-3 h-[316px] border rounded-xl p-6 bg-zinc-50 border-zinc-300 dark:border-zinc-700 dark:bg-zinc-800">
          {showSkeleton ? <UsedItemReasonBarChartSkeleton /> : <UsedItemReasonBarChart />}
        </div>
        <div className="col-span-12 md:col-span-6 h-[316px] border rounded-xl p-6 bg-zinc-50 border-zinc-300 dark:border-zinc-700 dark:bg-zinc-800">
          {showSkeleton ? <UsedItemChartSkeleton /> : <UsedItemChart />}
        </div>
        <div className="col-span-12 md:col-span-6 h-[316px] border rounded-xl p-6 bg-zinc-50 border-zinc-300 dark:border-zinc-700 dark:bg-zinc-800">
          {showSkeleton ? <RecentActivitySkeleton /> : <RecentActivityCard />}
        </div>
        <div className="col-span-12 md:col-span-8 h-[400px] border rounded-xl p-6 bg-zinc-50 border-zinc-300 dark:border-zinc-700 dark:bg-zinc-800">
          {showSkeleton ? <DecisionSupportSystemSkeleton /> : <DecisionSupportSystemCard />}
        </div>
      </div>
    </div>
  );
}
