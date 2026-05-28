"use client";

import {
  IconPackage,
  IconShoppingCart,
  IconTruckDelivery,
  IconBuildingWarehouse,
  IconBuildingStore,
  IconUser,
  IconCategory,
  IconClipboardList,
} from "@tabler/icons-react";
import { useRecentActivity } from "@/hooks/useDashboard";

const MODULE_CONFIG = {
  ITEM: {
    icon: IconPackage,
    color: "text-white",
    bg: "bg-sky-700",
  },
  PURCHASE_ORDER: {
    icon: IconShoppingCart,
    color: "text-white",
    bg: "bg-amber-700",
  },
  RECEIVE_ITEM: {
    icon: IconTruckDelivery,
    color: "text-white",
    bg: "bg-emerald-700",
  },
  WAREHOUSE: {
    icon: IconBuildingWarehouse,
    color: "text-white",
    bg: "bg-violet-700",
  },
  SUPPLIER: {
    icon: IconBuildingStore,
    color: "text-white",
    bg: "bg-rose-700",
  },
  USER: {
    icon: IconUser,
    color: "text-white",
    bg: "bg-blue-700",
  },
  CATEGORY_ITEM: {
    icon: IconCategory,
    color: "text-white",
    bg: "bg-orange-700",
  },
  LOG_ITEM: {
    icon: IconClipboardList,
    color: "text-white",
    bg: "bg-teal-700",
  },
};

function timeAgo(dateStr) {
  const now = new Date();
  const date = new Date(dateStr);
  const seconds = Math.floor((now - date) / 1000);

  if (seconds < 60) return "Just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
  });
}

export default function RecentActivityCard() {
  const { data } = useRecentActivity();
  const activities = data?.data || [];

  if (activities.length === 0) {
    return (
      <div className="flex flex-col gap-4 h-full">
        <div className="flex flex-col items-start">
          <h2 className="text-md font-medium text-zinc-700 dark:text-zinc-200">
            Recent Activity
          </h2>
          <span className="text-xs text-zinc-400 dark:text-zinc-500">
            Latest actions
          </span>
        </div>

        <div className="flex-1 flex items-center justify-center">
          <p className="text-sm text-zinc-400 dark:text-zinc-500">
            No recent activity
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 h-full">
      <div className="flex flex-col items-start">
        <h2 className="text-md font-medium text-zinc-700 dark:text-zinc-200">
          Recent Activity
        </h2>
        <span className="text-xs text-zinc-400 dark:text-zinc-500">
          Latest actions
        </span>
      </div>

      <div className="flex-1 flex flex-col gap-2 overflow-y-auto pr-1 scrollbar-thin">
        {activities.map((activity) => {
          const config = MODULE_CONFIG[activity.module] || MODULE_CONFIG.ITEM;
          const Icon = config.icon;

          return (
            <div
              key={activity.id}
              className="flex items-start gap-3 py-2 border-b border-zinc-200 dark:border-zinc-700/50 last:border-b-0"
            >
              <div
                className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${config.bg}`}
              >
                <Icon size={16} className={config.color} />
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-xs text-zinc-700 dark:text-zinc-200 leading-tight truncate">
                  {activity.reason}
                </p>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-[11px] text-zinc-400 dark:text-zinc-500">
                    {activity.user_name}
                  </span>
                  <span className="text-[11px] text-zinc-400 dark:text-zinc-500">
                    ·
                  </span>
                  <span className="text-[11px] text-zinc-400 dark:text-zinc-500">
                    {timeAgo(activity.created_at)}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
