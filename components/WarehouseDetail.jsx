"use client";

import { IconX, IconLoader, IconBuildingWarehouse } from "@tabler/icons-react";
import { useWarehouseFetch } from "@/hooks/useWarehouse";
import { formatDate } from "@/lib/helper";

function LogItem({ log, isLast }) {
  const formatClause = (clause) => {
    return clause;
  };

  return (
    <div className="flex gap-3">
      <div className="flex flex-col items-center">
        <div className="w-2 h-2 rounded-full bg-sky-700 mt-1.5 shrink-0" />
        {!isLast && <div className="w-px flex-1 bg-zinc-200 dark:bg-zinc-700 mt-1" />}
      </div>
      <div className={`flex flex-col gap-0.5 ${!isLast ? "pb-4" : ""}`}>
        <p className="text-sm text-zinc-700 dark:text-zinc-200">{formatClause(log.clause)}</p>
        <div className="flex items-center gap-2 mt-0.5">
          <span className="text-xs text-zinc-400">{log.user_name}</span>
          <span className="text-xs text-zinc-300 dark:text-zinc-600">·</span>
          <span className="text-xs text-zinc-400">
            {formatDate(log.time, true)}
          </span>
        </div>
      </div>
    </div>
  );
}

export default function WarehouseDetail({ className, onClick, warehouse }) {
  const { warehouseDetail, isLoading } = useWarehouseFetch(warehouse?.id);

  return (
    <div className="overflow-x-hidden">
      <div className={`relative bg-zinc-100 dark:bg-zinc-800 px-6 lg:px-16 py-12 ${className}`}>
        <button className="absolute top-8 right-8 cursor-pointer text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 transition-colors" onClick={onClick}>
          <IconX />
        </button>

        <h1 className="text-zinc-700 dark:text-zinc-200 text-xl font-medium">Warehouse Detail</h1>
        <hr className="my-6 border-zinc-400 dark:border-zinc-700" />

        {isLoading ? (
          <div className="flex justify-center py-16">
            <IconLoader className="animate-spin text-zinc-400" size={24} />
          </div>
        ) : (
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-6 p-6 border bg-zinc-50 dark:bg-zinc-900/30 border-zinc-300 dark:border-zinc-600 rounded-xl">
              <div className="flex items-center gap-4">
                <IconBuildingWarehouse className="text-white p-1 bg-sky-700 rounded-lg" size={36} />
                <p className="text-lg text-zinc-700 dark:text-zinc-200 font-medium">{warehouseDetail?.name}</p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-6 ">
                <div>
                  <p className="text-sm text-zinc-700 dark:text-zinc-200 font-medium uppercase tracking-wide mb-2 border-l-4 border-sky-700 pl-2">City</p>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400 ml-3">{warehouseDetail?.city}</p>
                </div>
                <div>
                  <p className="text-sm text-zinc-700 dark:text-zinc-200 font-medium uppercase tracking-wide mb-2 border-l-4 border-sky-700 pl-2">Postal Code</p>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400 ml-3">{warehouseDetail?.postal_code}</p>
                </div>
                <div className="col-span-2 md:col-span-1">
                  <p className="text-sm text-zinc-700 dark:text-zinc-200 font-medium uppercase tracking-wide mb-2 border-l-4 border-sky-700 pl-2">Address</p>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400 ml-3">{warehouseDetail?.address}</p>
                </div>
                <div className="col-span-2 md:col-span-3">
                  <p className="text-sm text-zinc-700 dark:text-zinc-200 font-medium uppercase tracking-wide mb-2 border-l-4 border-sky-700 pl-2">Description</p>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400 ml-3">{warehouseDetail?.description || "-"}</p>
                </div>
              </div>
            </div>

            <div>
              <p className="text-sm text-zinc-700 dark:text-zinc-200 font-medium uppercase tracking-wide mb-4">Activity Log</p>
              {warehouseDetail?.logs?.length === 0 || !warehouseDetail?.logs ? (
                <p className="text-sm text-zinc-500 dark:text-zinc-200">No activity yet.</p>
              ) : (
                <div>
                  {[...(warehouseDetail?.logs ?? [])].reverse().map((log, idx, arr) => (
                    <LogItem key={idx} log={log} isLast={idx === arr.length - 1} />
                  ))}
                </div>
              )}
            </div>

            {(warehouseDetail?.created_at || warehouseDetail?.updated_at) && (
              <div className="flex items-center gap-6 pt-2 ">
                {warehouseDetail?.created_at && (
                  <div>
                    <p className="text-sm text-zinc-700 dark:text-zinc-200 font-medium mb-0.5">Created at</p>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">
                      {formatDate(warehouseDetail?.created_at, true)}
                    </p>
                  </div>
                )}
                {warehouseDetail?.updated_at && (
                  <div>
                    <p className="text-sm text-zinc-700 dark:text-zinc-200 font-medium mb-0.5">Last updated</p>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">
                      {formatDate(warehouseDetail?.updated_at, true)}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
