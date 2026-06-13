"use client";

import { IconAlertTriangle, IconBell, IconPackageOff, IconTrash, IconXFilled } from "@tabler/icons-react";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import { useNotification } from "@/components/provider/NotificationProvider";

dayjs.extend(relativeTime);

export default function NotificationDropdown({ open }) {
  const { notifications, clearAll, removeNotification } = useNotification();

  return (
    <div
      id="notif-dropdown"
      className={`absolute right-0 w-80 md:w-100 rounded-lg mt-3 border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 z-10 shadow-lg overflow-hidden transition-all duration-300 origin-top ${
        open
          ? "opacity-100 scale-100 translate-y-0 visible"
          : "opacity-0 scale-95 -translate-y-2 invisible pointer-events-none"
      }`}
    >

      <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-100 dark:border-zinc-700/50">
        <div className="flex items-center gap-2">
          <IconBell size={18} stroke={1.5} className="text-zinc-500 dark:text-zinc-400" />
          <span className="text-sm font-medium text-zinc-700 dark:text-zinc-200">Notifications</span>
         
        </div>
        {notifications.length > 0 && (
          <button
            onClick={clearAll}
            className="flex items-center gap-1 text-sm text-zinc-400 hover:text-red-400 dark:hover:text-red-400 transition-colors duration-200 cursor-pointer"
          >
            <IconTrash size={12} />
            Clear all
          </button>
        )}
      </div>

      <ul className="max-h-72 overflow-y-auto divide-y divide-zinc-100  dark:divide-zinc-700/50">
        {notifications.length === 0 ? (
          <li className="flex flex-col items-center gap-2 py-8 text-zinc-400 dark:text-zinc-500">
            <IconPackageOff size={28} stroke={1.5} />
            <span className="text-xs">No notifications</span>
          </li>
        ) : (
          notifications.map((notif) => (
            <li
              key={notif.id}
              className={`flex items-start gap-3 px-4 py-3 group transition-colors duration-150 ${
                !notif.read
                  ? "bg-zinc-50 dark:bg-sky-900/10"
                  : "hover:bg-zinc-100 dark:hover:bg-zinc-700/20"
              }`}
            >
              <div className="mt-0.5 w-7 h-7 rounded-lg flex items-center justify-center shrink-0">
                <IconAlertTriangle size={14} className="text-amber-500" />
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-zinc-700 dark:text-zinc-200 truncate">
                  {notif.item_name}
                </p>
                <p className="text-xs text-zinc-400 dark:text-zinc-500 mt-0.5">
                  {notif.warehouse}{" "} &bull; Reorder needed
                </p>
                <p className="text-xs text-zinc-300 dark:text-zinc-600 mt-0.5">
                  {dayjs(notif.timestamp).fromNow()}
                </p>
              </div>

              <button
                onClick={() => removeNotification(notif.id)}
                title="Mark as reordered"
                className="opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300 transition-all duration-150 shrink-0"
              >
                <IconXFilled size={12} />
              </button>
            </li>
          ))
        )}
      </ul>

      {/* Footer */}
      {notifications.length > 0 && (
        <div className="px-4 py-2 border-t border-zinc-100 dark:border-zinc-700/50 bg-zinc-50 dark:bg-zinc-800/50">
          <p className="text-xs text-zinc-400 dark:text-zinc-500">
            Click &times; on an item to mark it as reordered
          </p>
        </div>
      )}
    </div>
  );
}
