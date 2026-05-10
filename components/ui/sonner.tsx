"use client";

import { IconCircleCheck, IconInfoCircle, IconLoader2, IconAlertTriangle, IconAlertCircle } from "@tabler/icons-react";
import { useTheme } from "next-themes";
import { Toaster as Sonner, type ToasterProps } from "sonner";

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = "system" } = useTheme();

  return (
    <Sonner
      theme={theme as ToasterProps["theme"]}
      className="toaster group"
      icons={{
        success: <IconCircleCheck className="size-5 text-green-600" />,
        info: <IconInfoCircle className="size-5" />,
        warning: <IconAlertTriangle className="size-5 text-red-600" />,
        error: <IconAlertCircle className="size-5 text-red-600" />,
        loading: <IconLoader2 className="size-5 animate-spin" />,
      }}
      toastOptions={{
        classNames: {
          toast: "!bg-zinc-50 dark:!bg-zinc-800 !border !border-zinc-200 dark:!border-zinc-700 !shadow-lg !rounded-xl !px-5 !py-4 !text-zinc-700 dark:!text-zinc-200",
          title: "!text-sm !font-semibold",
          description: "!text-xs !text-zinc-500 dark:!text-zinc-400",
          actionButton: "!bg-blue-500 !text-white",
        },
      }}
      {...props}
    />
  );
};

export { Toaster };
