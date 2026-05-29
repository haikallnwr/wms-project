import useSWR from "swr";
import { dashboardService } from "@/service/dashboardService";
import { reportService } from "@/service/reportService";
import { dssService } from "@/service/dssService";

const SWR_OPTIONS = {
  suspense: false,
  revalidateOnFocus: false,
};

export const useItemSummary = () => {
  const { data, error, mutate, isLoading } = useSWR(
    "/api/dashboard/item-summary",
    dashboardService.getItemSummary,
    SWR_OPTIONS
  );
  return { data: data?.data || data, error, mutate, isLoading };
};

export const useUsedItemTrend = (reason = "ALL") => {
  const { data, error, mutate, isLoading } = useSWR(
    [`/api/dashboard/used-item-trend`, reason],
    ([_, r]) => dashboardService.getUsedItemTrend(r),
    SWR_OPTIONS
  );
  return { data: data?.data || data, error, mutate, isLoading };
};

export const usePOTrend = () => {
  const { data, error, mutate, isLoading } = useSWR(
    "/api/dashboard/po-trend",
    dashboardService.getPOTrend,
    SWR_OPTIONS
  );
  return { data: data?.data || data, error, mutate, isLoading };
};

export const useUsedItemReasonSummary = () => {
  const { data, error, mutate, isLoading } = useSWR(
    "/api/dashboard/used-item-reason",
    dashboardService.getUsedItemReasonSummary,
    SWR_OPTIONS
  );
  return { data: data?.data || data, error, mutate, isLoading };
};

export const useOverallSummary = () => {
  const { data, error, mutate, isLoading } = useSWR(
    "/api/dashboard/overall-summary",
    dashboardService.getOverallSummary,
    SWR_OPTIONS
  );
  return { data: data?.data || data, error, mutate, isLoading };
};

export const useRecentActivity = () => {
  const { data, error, mutate, isLoading } = useSWR(
    "/api/dashboard/recent-activity",
    dashboardService.getRecentActivity,
    SWR_OPTIONS
  );
  return { data: data?.data || data, error, mutate, isLoading };
};

export const useItemInOutQuantity = () => {
  const { data, error, mutate, isLoading } = useSWR(
    "/api/dashboard/item-in-out-quantity",
    dashboardService.getItemInOutQuantity,
    SWR_OPTIONS
  );
  return { data: data?.data || data, error, mutate, isLoading };
};

export const usePurchaseOrderStatus = () => {
  const { data, error, mutate, isLoading } = useSWR(
    "/api/reports/po-status-summary",
    async () => {
      const now = new Date()
      const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1)
      const body = {
        from_date: startOfMonth.toISOString(),
        to_date: now.toISOString(),
      }
      return reportService.getPurchaseOrderSummaryByStatus(body)
    },
    SWR_OPTIONS
  );
  return { data: data?.data || data, error, mutate, isLoading };
};

export const useDssRestock = () => {
  const { data, error, mutate, isLoading } = useSWR(
    "/api/notifications/dss_restock",
    dssService.getAll,
    SWR_OPTIONS
  );
  return { data: data?.data || data, error, mutate, isLoading };
};

export const useDashboardLoading = () => {
  const h1 = useItemSummary();
  const h2 = useUsedItemTrend();
  const h3 = usePOTrend();
  const h4 = useUsedItemReasonSummary();
  const h5 = useOverallSummary();
  const h6 = useRecentActivity();
  const h7 = usePurchaseOrderStatus();
  const h8 = useDssRestock();

  return h1.isLoading || h2.isLoading || h3.isLoading || h4.isLoading || h5.isLoading || h6.isLoading || h7.isLoading || h8.isLoading;
};
