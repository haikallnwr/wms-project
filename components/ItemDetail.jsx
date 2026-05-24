"use client";

import { IconX, IconLoader, IconBox } from "@tabler/icons-react";
import { useItemFetch } from "@/hooks/useItem";
import { formatDate } from "@/lib/helper";

function LogItem({ log, isLast }) {
  const formatClause = (clause) => {
    if (clause.startsWith("Update item of body:")) {
      try {
        const json = JSON.parse(clause.replace("Update item of body: ", ""));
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

export default function ItemDetail({ className, onClick, item }) {
  const { itemDetail, isFetching } = useItemFetch(item?.id);

  return (
    <div className="overflow-x-hidden">
      <div className={`relative bg-zinc-100 dark:bg-zinc-800 px-6 lg:px-16 py-12 ${className}`}>
        <button className="absolute top-8 right-8 cursor-pointer text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 transition-colors" onClick={onClick}>
          <IconX />
        </button>

        <h1 className="text-zinc-700 dark:text-zinc-200 text-xl font-medium">Item Detail</h1>
        <hr className="my-6 border-zinc-400 dark:border-zinc-700" />

        {isFetching ? (
          <div className="flex justify-center py-16">
            <IconLoader className="animate-spin text-zinc-400" size={24} />
          </div>
        ) : (
          <div className="flex flex-col gap-8">
            {/* Info utama */}
            <div className="flex flex-col gap-6 p-6 border bg-zinc-50 dark:bg-zinc-900/30 border-zinc-300 dark:border-zinc-600 rounded-xl">
              <div className="flex items-center gap-4">
                <IconBox className="text-white p-1 bg-sky-700 rounded-lg" size={36} />

                <p className="text-lg text-zinc-700 dark:text-zinc-200 font-medium">{itemDetail?.item_name}</p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-6 ">
                <div>
                  <p className="text-sm text-zinc-700 dark:text-zinc-200 font-medium uppercase tracking-wide mb-2 border-l-4 border-sky-700 pl-2">Product Code</p>
                  <span className="font-mono text-sm bg-zinc-100 dark:bg-zinc-700/50 border border-zinc-200 dark:border-zinc-600 text-zinc-500 dark:text-zinc-400 px-2 py-1 rounded ml-3">{itemDetail?.sku}</span>
                </div>
                <div>
                  <p className="text-sm text-zinc-700 dark:text-zinc-200 font-medium uppercase tracking-wide mb-2 border-l-4 border-sky-700 pl-2">Brand</p>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400 ml-3">{itemDetail?.item_brand}</p>
                </div>
                <div>
                  <p className="text-sm text-zinc-700 dark:text-zinc-200 font-medium uppercase tracking-wide mb-2 border-l-4 border-sky-700 pl-2">UOM</p>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400 ml-3">{itemDetail?.uom}</p>
                </div>
                <div>
                  <p className="text-sm text-zinc-700 dark:text-zinc-200 font-medium uppercase tracking-wide mb-2 border-l-4 border-sky-700 pl-2">Category</p>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400 ml-3">{itemDetail?.category_name}</p>
                </div>
                <div>
                  <p className="text-sm text-zinc-700 dark:text-zinc-200 font-medium uppercase tracking-wide mb-2 border-l-4 border-sky-700 pl-2">Begin Stock</p>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400 ml-3">{itemDetail?.begin_stock}</p>
                </div>
              </div>
            </div>

            {/* Warehouses */}
            <div>
              <p className="text-sm text-zinc-700 dark:text-zinc-200 font-medium uppercase tracking-wide mb-3">Warehouses</p>
              <div className="flex flex-col gap-2">
                {itemDetail?.warehouses.map((w) => (
                  <div key={w.warehouse_id} className="flex items-center justify-between px-4 py-3 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900/30">
                    <p className="text-sm text-zinc-700 dark:text-zinc-200">{w.warehouse_name}</p>
                    <div className="flex items-center gap-2">
                      <p className="text-sm text-zinc-400">Current stock</p>
                      <span className="text-sm font-medium text-zinc-700 dark:text-zinc-200 bg-white dark:bg-zinc-700 border border-zinc-200 dark:border-zinc-600 px-2.5 py-0.5 rounded-lg">{w.current_stock}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Activity Log */}
            <div>
              <p className="text-sm text-zinc-700 dark:text-zinc-200 font-medium uppercase tracking-wide mb-4">Activity Log</p>
              {itemDetail?.logs?.length === 0 ? (
                <p className="text-sm text-zinc-500 dark:text-zinc-200">No activity yet.</p>
              ) : (
                <div>
                  {[...(itemDetail?.logs ?? [])].reverse().map((log, idx, arr) => (
                    <LogItem key={idx} log={log} isLast={idx === arr.length - 1} />
                  ))}
                </div>
              )}
            </div>

            {/* Timestamps */}
            <div className="flex items-center gap-6 pt-2 ">
              <div>
                <p className="text-sm text-zinc-700 dark:text-zinc-200 font-medium mb-0.5">Created at</p>
                <p className="text-sm text-zinc-500 dark:text-zinc-400">
                  {formatDate(itemDetail?.created_at, true)}
                </p>
              </div>
              <div>
                <p className="text-sm text-zinc-700 dark:text-zinc-200 font-medium mb-0.5">Last updated</p>
                <p className="text-sm text-zinc-500 dark:text-zinc-400">
                  {formatDate(itemDetail?.updated_at, true)}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
