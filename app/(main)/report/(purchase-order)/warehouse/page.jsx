"use client"

import { useState } from "react"
import useSWR from "swr"
import TanstackTable from "@/components/reports/TanstackTable"
import { reportService } from "@/service/reportService"
import { detailColumns } from "@/components/reports/columns/detailColumns"
import { warehouseSummaryColumn } from "@/components/reports/columns/warehouseSummaryColumns"
import ReportFilterPOByWarehouseSidebar from "@/components/reports/ReportFilterPOByWarehouseSidebar"

export default function ReportPurchaseOrderByWarehouse() {
    const [filters, setFilters] = useState(null)
    const shouldFetch = Boolean(filters?.from_date && filters?.to_date)
    const { data, isLoading, error } = useSWR(shouldFetch ? ["purchase-order-by-warehouse", filters] : null,
        async () => {
            const [detail, summary] = await Promise.all([reportService.getPurchaseOrderDetail(filters), reportService.getPurchaseOrderSummaryByWarehouse(filters)])
            return { detail, summary }
        }, {
        revalidateOnFocus: false,
        keepPreviousData: true
    }
    )

    return (
        <div className="min-h-screen pt-5">
            <div className="border-b">
                <div className="px-6 py-5 flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">
                            Purchase Order By Warehouse
                        </h1>
                        <p className="text-sm text-gray-500 mt-1">
                            Summary & detail purchase order report
                        </p>
                    </div>
                    <ReportFilterPOByWarehouseSidebar
                        onProcess={setFilters}
                    />
                </div>
            </div>

            <div className="p-6">
                {!shouldFetch && (
                    <div className="border rounded-2xl p-14 text-center">
                        <h2 className="text-lg font-semibold text-gray-800">
                            Generate Report
                        </h2>
                        <p className="text-gray-500 mt-2">
                            Please select from date and to date first to generate report.
                        </p>
                    </div>
                )}

                {error && shouldFetch && (
                    <div className="bg-red-50 border border-red-200 rounded-2xl p-5 mb-6">
                        <div className="flex items-start gap-3">
                            <span className="text-red-500 mt-0.5 shrink-0">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </span>
                            <div>
                                <p className="text-sm font-semibold text-red-700">
                                    {error?.response?.data?.metadata?.msg ?? "Invalid request"}
                                </p>
                                {error?.response?.data?.err && (
                                    <p className="text-xs text-red-500 mt-0.5">
                                        {error.response.data.err}
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>
                )}
                {shouldFetch && (
                    <div className="space-y-8">
                        <div className="border rounded-2xl overflow-hidden">
                            <div className="px-6 py-5 border-b flex items-center justify-between">
                                <div>
                                    <h2 className="text-lg font-semibold">
                                        Summary
                                    </h2>
                                    <p className="text-sm text-gray-500 mt-1">
                                        Purchase order summary by warehouse
                                    </p>
                                </div>

                                {isLoading && (
                                    <span className="text-sm text-blue-600">
                                        Reloading...
                                    </span>
                                )}
                            </div>
                            <div className="p-6">
                                <TanstackTable
                                    data={
                                        data?.summary?.data || []
                                    }
                                    columns={
                                        warehouseSummaryColumn
                                    }
                                    loading={
                                        isLoading
                                    }
                                />
                            </div>
                        </div>

                        <div className="border rounded-2xl overflow-hidden">
                            <div className="px-6 py-5 border-b flex items-center justify-between">
                                <div>
                                    <h2 className="text-lg font-semibold">
                                        Detail
                                    </h2>
                                    <p className="text-sm text-gray-500 mt-1">
                                        Complete purchase order transaction detail
                                    </p>
                                </div>
                                {isLoading && (
                                    <span className="text-sm text-blue-600">
                                        Reloading...
                                    </span>
                                )}
                            </div>
                            <div className="p-6">
                                <TanstackTable
                                    data={
                                        data?.detail?.data || []
                                    }
                                    columns={
                                        detailColumns
                                    }
                                    loading={
                                        isLoading
                                    }
                                />
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}