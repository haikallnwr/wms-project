"use client";

import { IconX, IconLoader, IconTruckDelivery } from "@tabler/icons-react";
import { useSupplierFetch } from "@/hooks/useSupplier";
import { formatDate } from "@/lib/helper";

function LogItem({ log, isLast }) {
  const formatClause = (clause) => {
    if (clause.startsWith("Update Supplier at field:")) {
      try {
        const json = JSON.parse(clause.replace("Update Supplier at field: ", ""));
        const keys = Object.keys(json).join(", ");
        return `Updated fields: ${keys}`;
      } catch {
        return clause;
      }
    }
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

export default function SupplierDetail({ className, onClick, supplier }) {
  const { supplierDetail, isLoading } = useSupplierFetch(supplier?.id);

  return (
    <div className="overflow-x-hidden">
      <div className={`relative bg-zinc-100 dark:bg-zinc-800 px-6 lg:px-16 py-12 ${className}`}>
        <button className="absolute top-8 right-8 cursor-pointer text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 transition-colors" onClick={onClick}>
          <IconX />
        </button>

        <h1 className="text-zinc-700 dark:text-zinc-200 text-xl font-medium">Supplier Detail</h1>
        <hr className="my-6 border-zinc-400 dark:border-zinc-700" />

        {isLoading ? (
          <div className="flex justify-center py-16">
            <IconLoader className="animate-spin text-zinc-400" size={24} />
          </div>
        ) : (
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-6 p-6 border bg-zinc-50 dark:bg-zinc-900/30 border-zinc-300 dark:border-zinc-600 rounded-xl">
              <div className="flex items-center gap-4">
                <IconTruckDelivery className="text-white p-1 bg-sky-700 rounded-lg" size={36} />
                <p className="text-xl text-zinc-700 dark:text-zinc-200 font-medium">{supplierDetail?.name}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 ">
                <div>
                  <p className="text-sm text-zinc-700 dark:text-zinc-200 font-medium uppercase tracking-wide mb-2 border-l-4 border-sky-700 pl-2">City</p>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400 ml-3">{supplierDetail?.city}</p>
                </div>
                <div>
                  <p className="text-sm text-zinc-700 dark:text-zinc-200 font-medium uppercase tracking-wide mb-2 border-l-4 border-sky-700 pl-2">Postal Code</p>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400 ml-3">{supplierDetail?.postal_code}</p>
                </div>
                <div className="md:col-span-2">
                  <p className="text-sm text-zinc-700 dark:text-zinc-200 font-medium uppercase tracking-wide mb-2 border-l-4 border-sky-700 pl-2">Address</p>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400 ml-3">{supplierDetail?.address}</p>
                </div>
              </div>
            </div>

            {/* Activity Log */}
            <div>
              <p className="text-sm text-zinc-700 dark:text-zinc-200 font-medium uppercase tracking-wide mb-4">Activity Log</p>
              {!supplierDetail?.logs || supplierDetail.logs.length === 0 ? (
                <p className="text-sm text-zinc-500 dark:text-zinc-200">No activity yet.</p>
              ) : (
                <div>
                  {[...supplierDetail.logs].reverse().map((log, idx, arr) => (
                    <LogItem key={idx} log={log} isLast={idx === arr.length - 1} />
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
