"use client"

import { useState } from "react"
import useSWR from "swr"

import ReportFilterPOByItemSidebar from "@/components/reports/ReportFilterPOByItemSidebar"
import TanstackTable from "@/components/reports/TanstackTable"

import { reportService } from "@/service/reportService"

import { detailColumns } from "@/components/reports/columns/detailColumns"
import { itemSummaryColumn } from "@/components/reports/columns/itemSummaryColumns"

export default function ReportPurchaseOrderByItemPage() {

    const [filters, setFilters] = useState(null)
    const shouldFetch = Boolean( filters?.from_date && filters?.to_date )
    const { data, isLoading, error } = useSWR( shouldFetch? ["purchase-order-by-item", filters]: null,
        async () => {
            const [ detail, summary ] = await Promise.all([reportService.getPurchaseOrderDetail(filters), reportService.getPurchaseOrderSummaryByItem(filters)])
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
                            Purchase Order By Item
                        </h1>
                        <p className="text-sm text-gray-500 mt-1">
                            Summary & detail purchase order report
                        </p>
                    </div>
                    <ReportFilterPOByItemSidebar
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
                    <div className="bg-red-50 border border-red-200 rounded-2xl p-5 text-red-700 mb-6">

                        Failed load report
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
                                        Purchase order summary by item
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
                                        itemSummaryColumn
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