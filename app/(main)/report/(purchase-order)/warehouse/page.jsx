"use client";

import { useState } from "react";
import Link from "next/link";
import useSWR from "swr";
import { IconClipboardData, IconFilter2Share, IconPlus } from "@tabler/icons-react";
import TanstackTable from "@/components/reports/TanstackTable";
import { reportService } from "@/service/reportService";
import { detailColumns } from "@/components/reports/columns/detailColumns";
import { warehouseSummaryColumn } from "@/components/reports/columns/warehouseSummaryColumns";
import ReportFilterPOByWarehouseSidebar from "@/components/reports/ReportFilterPOByWarehouseSidebar";
import { exportService } from "@/service/exportService";
import { IconDownload } from "@tabler/icons-react";

export default function ReportPurchaseOrderByWarehouse() {
  const [filters, setFilters] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  const shouldFetch = Boolean(filters?.from_date && filters?.to_date);
  const { data, isLoading, error } = useSWR(
    shouldFetch ? ["purchase-order-by-warehouse", filters] : null,
    async () => {
      const [detail, summary] = await Promise.all([reportService.getPurchaseOrderDetail(filters), reportService.getPurchaseOrderSummaryByWarehouse(filters)]);
      return { detail, summary };
    },
    {
      revalidateOnFocus: false,
      keepPreviousData: true,
    },
  );

  const toggleForm = () => {
    setIsFormOpen(!isFormOpen);
  };

  const handleDownload = async () => {
    if (!filters) return;
    setIsDownloading(true);
    try {
      await exportService.downloadPOByWarehouseReport(filters);
    } catch (error) {
      console.error(error);
      alert("Failed to download Excel");
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="relative">
      <div className="flex flex-col md:flex-row justify-between md:items-end gap-2 py-8">
        <div>
          <h1 className="font-medium text-xl text-zinc-700 dark:text-zinc-200">Purchase Order By Warehouse</h1>
          <p className="text-md"> Summary & detail purchase order report</p>
        </div>
        <Link href="" onClick={toggleForm} className="flex items-center justify-center gap-2 bg-sky-700 text-zinc-50 px-4 py-3 text-sm font-medium rounded-lg hover:bg-sky-800 transition-colors duration-200">
          <span>
            <IconFilter2Share size={16} />
          </span>
          Filter Report
        </Link>
      </div>

      <div className="py-6">
        {!shouldFetch && (
          <div className="border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800/50 rounded-2xl p-14 flex flex-col items-center">
            <IconClipboardData className="text-zinc-300 dark:text-zinc-600" size={48} />
            <h2 className="text-lg font-medium text-zinc-700 dark:text-zinc-200">Generate Report</h2>
            <p className="text-zinc-400 dark:text-zinc-500 mt-2">Please select from date and to date first to generate report.</p>
          </div>
        )}

        {error && shouldFetch && (
          <div className="bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800/50 rounded-2xl p-5 mb-6">
            <div className="flex items-start gap-3">
              <span className="text-red-500 mt-0.5 shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </span>
              <div>
                <p className="text-sm font-semibold text-red-700">{error?.response?.data?.metadata?.msg ?? "Invalid request"}</p>
                {error?.response?.data?.err && <p className="text-xs text-red-500 mt-0.5">{error.response.data.err}</p>}
              </div>
            </div>
          </div>
        )}
        {shouldFetch && !error && (
          <div className="space-y-8">
            <div className="border border-zinc-300 dark:border-zinc-700 rounded-2xl overflow-hidden bg-zinc-50 dark:bg-zinc-800">
              <div className="px-6 py-5 border-b border-zinc-300 dark:border-zinc-700 flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-medium text-zinc-700 dark:text-zinc-200">Summary</h2>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">Purchase order summary by warehouse</p>
                </div>

                <div className="flex items-center gap-4">
                  {isLoading && <span className="text-sm text-blue-600">Reloading...</span>}
                  
                  {(data?.summary?.data?.length > 0 || data?.detail?.data?.length > 0) && (
                    <button
                      onClick={handleDownload}
                      disabled={isDownloading || isLoading}
                      className="flex items-center gap-2 text-zinc-600 dark:text-zinc-300 px-3 py-1.5 text-sm font-medium rounded-md hover:bg-zinc-200 dark:hover:bg-zinc-700 border border-zinc-300 dark:border-zinc-700 disabled:opacity-50 transition-colors cursor-pointer"
                    >
                      <IconDownload size={16} />
                      {isDownloading ? "Downloading..." : "Export Excel"}
                    </button>
                  )}
                </div>
              </div>
              <div className="p-6">
                <TanstackTable data={data?.summary?.data || []} columns={warehouseSummaryColumn} loading={isLoading} />
              </div>
            </div>

            <div className="border rounded-2xl border-zinc-300 dark:border-zinc-700 overflow-hidden bg-zinc-50 dark:bg-zinc-800">
              <div className="px-6 py-5 border-b border-zinc-300 dark:border-zinc-700 flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-medium text-zinc-700 dark:text-zinc-200">Detail</h2>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">Complete purchase order transaction detail</p>
                </div>
                {isLoading && <span className="text-sm text-blue-600">Reloading...</span>}
              </div>
              <div className="p-6">
                <TanstackTable data={data?.detail?.data || []} columns={detailColumns} loading={isLoading} />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Form modal - same pattern as items page */}

      {isFormOpen && <div className="fixed top-0 left-0 right-0 bottom-0 bg-zinc-400/20 backdrop-blur-xs z-100" />}

      <div className={`fixed top-0 bottom-0 right-0 w-full lg:w-1/3 z-100 transition-all duration-300 ease-in-out origin-right ${isFormOpen ? "opacity-100 translate-x-0" : "opacity-0 translate-x-full"}`}>
        <ReportFilterPOByWarehouseSidebar onProcess={setFilters} isOpen={isFormOpen} onToggle={toggleForm} />
      </div>
    </div>
  );
}
