"use client";

import { useTheme } from "next-themes";
import { IconMoon, IconSun } from "@tabler/icons-react";

export default function ToggleTheme() {
  const { theme, setTheme } = useTheme();

  return (
    <button className="transition-colors duration-200 dark:text-shadow-zinc-100" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
      {theme === "dark" ? <IconSun stroke={1.5} /> : <IconMoon stroke={1.5} />}
    </button>
  );
}
