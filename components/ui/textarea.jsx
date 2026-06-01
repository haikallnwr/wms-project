import { forwardRef } from "react";

const TextArea = forwardRef(({ label, error, rows = 3, ...props }, ref) => {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-medium text-zinc-700 dark:text-zinc-200">{label}</label>

      <textarea
        ref={ref}
        rows={rows}
        className={`
          text-sm text-zinc-700 dark:text-zinc-400 w-full rounded-lg border px-3 py-2 outline-none
          focus:border-sky-700 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 transition-all duration-200 ease-in-out focus:shadow-[0_0_0_3px_rgba(52,152,219,0.08)]
          ${error ? "border-red-500 focus:border-red-500" : "border-zinc-400 dark:border-zinc-500"}
        `}
        {...props}
      />

      {error?.message && <p className="text-sm text-red-500 text-end">{error.message}</p>}
    </div>
  );
});

TextArea.displayName = "TextArea";
export default TextArea;
