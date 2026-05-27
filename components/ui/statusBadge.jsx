"use client";

export default function StatusBadge({ config }) {
  if (!config) return null;

  const colorMap = {
    emerald: {
      bg: "bg-emerald-700 dark:bg-emerald-700",
      text: "text-zinc-100 dark:text-zinc-100",
      ring: "ring-emerald-700/20 dark:ring-emerald-700/30",
      dot: "bg-zinc-100",
    },
    sky: {
      bg: "bg-sky-700 dark:bg-sky-700",
      text: "text-zinc-100 dark:text-zinc-100",
      ring: "ring-sky-700/20 dark:ring-sky-700/30",
      dot: "bg-zinc-100",
    },
    amber: {
      bg: "bg-amber-700 dark:bg-amber-700",
      text: "text-zinc-100 dark:text-zinc-100",
      ring: "ring-amber-700/20 dark:ring-amber-700/30",
      dot: "bg-zinc-100",
    },
    violet: {
      bg: "bg-violet-700 dark:bg-violet-700",
      text: "text-zinc-100 dark:text-zinc-100",
      ring: "ring-violet-700/20 dark:ring-violet-700/30",
      dot: "bg-zinc-100",
    },
    rose: {
      bg: "bg-rose-700 dark:bg-rose-700",
      text: "text-zinc-100 dark:text-zinc-100",
      ring: "ring-rose-700/20 dark:ring-rose-700/30",
      dot: "bg-zinc-100",
    },
    zinc: {
      bg: "bg-zinc-100 dark:bg-zinc-500/10",
      text: "text-zinc-600 dark:text-zinc-400",
      ring: "ring-zinc-500/20 dark:ring-zinc-400/30",
      dot: "bg-zinc-400",
    },
    blue: {
      bg: "bg-blue-700 dark:bg-blue-700",
      text: "text-zinc-100 dark:text-zinc-100",
      ring: "ring-blue-700/20 dark:ring-blue-700/30",
      dot: "bg-zinc-100",
    },
    orange: {
      bg: "bg-orange-700 dark:bg-orange-700",
      text: "text-zinc-100 dark:text-zinc-100",
      ring: "ring-orange-700/20 dark:ring-orange-700/30",
      dot: "bg-zinc-100",
    },
    teal: {
      bg: "bg-teal-700 dark:bg-teal-700",
      text: "text-zinc-100 dark:text-zinc-100",
      ring: "ring-teal-600/20 dark:ring-teal-400/30",
      dot: "bg-zinc-100",
    },
  };

  const styles = colorMap[config.color] || colorMap.zinc;

  return (
    <span
      className={`
        inline-flex items-center gap-1.5
        px-2.5 py-1 rounded-full
        text-xs font-medium w-max tracking-wide
        ring-1 ring-inset
        ${styles.bg} ${styles.text} ${styles.ring}
        transition-all duration-200
      `}
    >
     
      {config.label}
    </span>
  );
}
