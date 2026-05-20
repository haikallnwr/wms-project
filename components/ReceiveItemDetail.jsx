"use client";

import { IconX, IconLoader, IconPackage } from "@tabler/icons-react";
import { useReceiveItemFetch } from "@/hooks/useReceiveItem";
import { formatDate } from "@/lib/helper";

export default function ReceiveItemDetail({ className, onClick, receiveItem }) {
  const { receiveItemDetail, isFetching } = useReceiveItemFetch(receiveItem?.id);

  return (
    <div className="overflow-x-hidden">
      <div className={`relative bg-zinc-100 dark:bg-zinc-800 px-6 lg:px-16 py-12 ${className}`}>
        <button className="absolute top-8 right-8 cursor-pointer text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 transition-colors" onClick={onClick}>
          <IconX />
        </button>

        <h1 className="text-zinc-700 dark:text-zinc-200 text-xl font-medium">Receive Item Detail</h1>
        <hr className="my-6 border-zinc-400 dark:border-zinc-700" />

        {isFetching ? (
          <div className="flex justify-center py-16">
            <IconLoader className="animate-spin text-zinc-400" size={24} />
          </div>
        ) : (
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-6 p-6 border bg-zinc-50 dark:bg-zinc-900/30 border-zinc-300 dark:border-zinc-600 rounded-xl">
              <div className="flex items-center gap-4">
                <IconPackage className="text-white p-1 bg-sky-700 rounded-lg" size={36} />
                <p className="text-xl text-zinc-700 dark:text-zinc-200 font-medium">{receiveItemDetail?.code}</p>
              </div>

              <div className="grid grid-cols-2 gap-6 ">
                <div>
                  <p className="text-sm text-zinc-700 dark:text-zinc-200 font-medium uppercase tracking-wide mb-2 border-l-4 border-sky-700 pl-2">Purchase Code</p>
                  <span className="font-mono text-sm bg-zinc-100 dark:bg-zinc-700/50 border border-zinc-200 dark:border-zinc-600 text-zinc-500 dark:text-zinc-400 px-2 py-1 rounded ml-3">{receiveItemDetail?.purchase_order_code}</span>
                </div>
                <div>
                  <p className="text-sm text-zinc-700 dark:text-zinc-200 font-medium uppercase tracking-wide mb-2 border-l-4 border-sky-700 pl-2">Receive Date</p>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400 ml-3">{formatDate(receiveItemDetail?.receive_date)}</p>
                </div>
                <div>
                  <p className="text-sm text-zinc-700 dark:text-zinc-200 font-medium uppercase tracking-wide mb-2 border-l-4 border-sky-700 pl-2">Receiver</p>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400 ml-3">{receiveItemDetail?.receive_name}</p>
                </div>
                <div>
                  <p className="text-sm text-zinc-700 dark:text-zinc-200 font-medium uppercase tracking-wide mb-2 border-l-4 border-sky-700 pl-2">Remarks</p>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400 ml-3">{receiveItemDetail?.remarks}</p>
                </div>
              </div>
            </div>

            {receiveItemDetail?.receive_details && receiveItemDetail.receive_details.length > 0 && (
              <div>
                <p className="text-sm text-zinc-700 dark:text-zinc-200 font-medium uppercase tracking-wide mb-3">Received Items</p>
                <div className="flex flex-col gap-2">
                  {receiveItemDetail.receive_details.map((item, idx) => (
                    <div key={idx} className="flex flex-col gap-3 px-4 py-3 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900/30">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-zinc-700 dark:text-zinc-200">{item.item_name}</p>
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-2">
                            <p className="text-sm text-zinc-400">Order</p>
                            <span className="text-sm font-medium text-zinc-700 dark:text-zinc-200 bg-white dark:bg-zinc-700 border border-zinc-200 dark:border-zinc-600 px-2 py-0.5 rounded-lg">{item.order_qty}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <p className="text-sm text-zinc-400">Received</p>
                            <span className="text-sm font-medium text-zinc-700 dark:text-zinc-200 bg-white dark:bg-zinc-700 border border-zinc-200 dark:border-zinc-600 px-2 py-0.5 rounded-lg">{item.receive_qty}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <p className="text-sm text-zinc-400">Outstanding</p>
                            <span className="text-sm font-medium text-zinc-700 dark:text-zinc-200 bg-white dark:bg-zinc-700 border border-zinc-200 dark:border-zinc-600 px-2 py-0.5 rounded-lg">{item.outstanding_qty}</span>
                          </div>
                        </div>
                      </div>
                      {item.remarks && (
                        <div className="text-sm text-zinc-500 dark:text-zinc-400 bg-white dark:bg-zinc-800 p-2 rounded border border-zinc-200 dark:border-zinc-700">
                          <span className="font-medium mr-1">Remarks:</span> {item.remarks}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}


          </div>
        )}
      </div>
    </div>
  );
}
