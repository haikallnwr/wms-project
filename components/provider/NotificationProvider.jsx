"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { io } from "socket.io-client";
import { toast } from "sonner";

const NotificationContext = createContext(null);

const STORAGE_KEY = "wms_notifications";
const MAX_NOTIFICATIONS = 50;

function safeParseStorage(key, fallback) {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function safeSaveStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {}
}

export function NotificationProvider({ children }) {
  const [notifications, setNotifications] = useState([]);
  const [mounted, setMounted] = useState(false);

  const socketRef = useRef(null);

  useEffect(() => {
    const saved = safeParseStorage(STORAGE_KEY, []);
    setNotifications(saved);
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    safeSaveStorage(STORAGE_KEY, notifications);
  }, [notifications, mounted]);

  useEffect(() => {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL;
    if (!apiUrl) return;

    const socket = io(apiUrl, {
      reconnection: true,
      reconnectionAttempts: 5,
      reconnectionDelay: 2000,
    });

    socketRef.current = socket;

    socket.on("reorder-notification", (data) => {
      const itemName = String(data?.item_name ?? "Unknown Item");
      const warehouse = String(data?.warehouse ?? "Unknown Warehouse");
      const reorderPoint = Number(data?.reorder_point ?? 0);

      setNotifications((prev) => {
        const alreadyExists = prev.some(
          (n) => n.item_name === itemName && n.warehouse === warehouse
        );

        if (alreadyExists) return prev;

        toast.warning(`Stock is low: ${itemName}`, {
          id: `toast-${itemName}-${warehouse}`,
          description: `Warehouse ${warehouse} — stock is below reorder point`,
          position: "top-center",
        });

        const newNotif = {
          id: `${itemName}-${warehouse}-${Date.now()}`,
          item_name: itemName,
          warehouse: warehouse,
          reorder_point: reorderPoint,
          read: false,
          timestamp: new Date().toISOString(),
        };

        return [newNotif, ...prev].slice(0, MAX_NOTIFICATIONS);
      });
    });

    return () => {
      socket.disconnect();
      socketRef.current = null;
    };
  }, []);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAllRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  const removeNotification = useCallback((id) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  }, []);

  const clearAll = useCallback(() => {
    setNotifications([]);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {}
  }, []);

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        unreadCount,
        mounted,
        markAllRead,
        removeNotification,
        clearAll,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotification() {
  const ctx = useContext(NotificationContext);
  if (!ctx) {
    throw new Error("useNotification must be used within NotificationProvider");
  }
  return ctx;
}
