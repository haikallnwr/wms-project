import { forwardRef } from "react";
import { IconSearch } from "@tabler/icons-react";

const Input = forwardRef(({ label, error, type = "text", ...props }, ref) => {
  const isSearch = type === "search";

  return (
    <div className="flex flex-col gap-2">
      {label && <label className="text-sm font-medium text-zinc-700 dark:text-zinc-200">{label}</label>}

      <div className="relative">
        {isSearch && <IconSearch size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 pointer-events-none" />}

        <input
          ref={ref}
          type={isSearch ? "text" : type}
          className={`
            min-h-[42px] text-sm text-zinc-700 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 dark:text-zinc-400 w-full rounded-lg border py-2 outline-none focus:border-sky-700 transition-all duration-200 ease-in-out focus:shadow-[0_0_0_3px_rgba(52,152,219,0.08)]
            ${isSearch ? "pl-9 pr-3" : "px-3"}
            ${error ? "border-red-500 focus:border-red-500" : "border-zinc-400 dark:border-zinc-500"}
          `}
          {...props}
        />
      </div>

      {error && <p className="text-sm text-red-500 text-end">{error}</p>}
    </div>
  );
});

Input.displayName = "Input";
export default Input;
