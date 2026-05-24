"use client";

import { IconX, IconLoader, IconFileInvoice } from "@tabler/icons-react";
import { usePurchaseOrderFetch } from "@/hooks/usePurchaseOrder";
import { formatDate } from "@/lib/helper";
import StatusBadge from "@/components/ui/statusBadge";
import { getStatusConfig } from "@/lib/statusConfig";

export default function PurchaseOrderDetail({ className, onClick, po }) {
  const { purchaseOrderDetail, isFetching } = usePurchaseOrderFetch(po?.id);

  return (
    <div className="overflow-x-hidden">
      <div className={`relative bg-zinc-100 dark:bg-zinc-800 px-6 lg:px-16 py-12 ${className}`}>
        <button className="absolute top-8 right-8 cursor-pointer text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 transition-colors" onClick={onClick}>
          <IconX />
        </button>

        <h1 className="text-zinc-700 dark:text-zinc-200 text-xl font-medium">Purchase Order Detail</h1>
        <hr className="my-6 border-zinc-400 dark:border-zinc-700" />

        {isFetching ? (
          <div className="flex justify-center py-16">
            <IconLoader className="animate-spin text-zinc-400" size={24} />
          </div>
        ) : (
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-6 p-6 border bg-zinc-50 dark:bg-zinc-900/30 border-zinc-300 dark:border-zinc-600 rounded-xl">
              <div className="flex items-center gap-4">
                <IconFileInvoice className="text-white p-1 bg-sky-700 rounded-lg" size={36} />
                <p className="text-xl text-zinc-700 dark:text-zinc-200 font-medium">{purchaseOrderDetail?.code}</p>
              </div>

              <div className="grid grid-cols-2 gap-6 ">
                <div>
                  <p className="text-sm text-zinc-700 dark:text-zinc-200 font-medium uppercase tracking-wide mb-2 border-l-4 border-sky-700 pl-2">Status</p>
                  <div className="ml-3">
                    <StatusBadge config={getStatusConfig("purchaseOrder", purchaseOrderDetail?.status)} />
                  </div>
                </div>
                <div>
                  <p className="text-sm text-zinc-700 dark:text-zinc-200 font-medium uppercase tracking-wide mb-2 border-l-4 border-sky-700 pl-2">Supplier</p>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400 ml-3">{purchaseOrderDetail?.supplier_name}</p>
                </div>
                <div>
                  <p className="text-sm text-zinc-700 dark:text-zinc-200 font-medium uppercase tracking-wide mb-2 border-l-4 border-sky-700 pl-2">Warehouse</p>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400 ml-3">{purchaseOrderDetail?.warehouse_name}</p>
                </div>
                <div className="col-span-2">
                  <p className="text-sm text-zinc-700 dark:text-zinc-200 font-medium uppercase tracking-wide mb-2 border-l-4 border-sky-700 pl-2">Remarks</p>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400 ml-3">{purchaseOrderDetail?.remarks || "-"}</p>
                </div>
              </div>
            </div>

            {purchaseOrderDetail?.order_details && purchaseOrderDetail.order_details.length > 0 && (
              <div>
                <p className="text-sm text-zinc-700 dark:text-zinc-200 font-medium uppercase tracking-wide mb-3">Order Items</p>
                <div className="flex flex-col gap-2">
                  {purchaseOrderDetail.order_details.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between px-4 py-3 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900/30">
                      <p className="text-sm text-zinc-700 dark:text-zinc-200">{item.item_name}</p>
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                          <p className="text-sm text-zinc-400">Qty</p>
                          <span className="text-sm font-medium text-zinc-700 dark:text-zinc-200 bg-white dark:bg-zinc-700 border border-zinc-200 dark:border-zinc-600 px-2.5 py-0.5 rounded-lg">{item.qty}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <p className="text-sm text-zinc-400">Outstanding</p>
                          <span className="text-sm font-medium text-zinc-700 dark:text-zinc-200 bg-white dark:bg-zinc-700 border border-zinc-200 dark:border-zinc-600 px-2.5 py-0.5 rounded-lg">{item.outstanding_qty}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="flex items-center gap-6 pt-2 ">
              <div>
                <p className="text-sm text-zinc-700 dark:text-zinc-200 font-medium mb-0.5">Created at</p>
                <p className="text-sm text-zinc-500 dark:text-zinc-400">
                  {formatDate(purchaseOrderDetail?.created_at, true)}
                </p>
              </div>
              <div>
                <p className="text-sm text-zinc-700 dark:text-zinc-200 font-medium mb-0.5">Last updated</p>
                <p className="text-sm text-zinc-500 dark:text-zinc-400">
                  {formatDate(purchaseOrderDetail?.updated_at, true)}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
