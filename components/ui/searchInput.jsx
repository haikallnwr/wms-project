"use client";

import { forwardRef } from "react";
import { IconSearch, IconX } from "@tabler/icons-react";

const SearchInput = forwardRef(({ value, onChange, onClear, placeholder = "Search...", className = "" }, ref) => {
  return (
    <div className={`relative w-full ${className}`}>
      <IconSearch size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 pointer-events-none" />
      <input ref={ref} type="text" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className="w-full pl-9 pr-8 py-3 text-sm rounded-lg border border-zinc-300 dark:border-zinc-600 bg-zinc-50 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200 placeholder:text-zinc-500 dark:placeholder:text-zinc-500 outline-none focus:border-sky-600 transition-all duration-200 ease-in-out focus:shadow-[0_0_0_3px_rgba(52,152,219,0.08)]" />
      {value && (
        <button onClick={onClear} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 transition-colors">
          <IconX size={14} />
        </button>
      )}
    </div>
  );
});

SearchInput.displayName = "SearchInput";
export default SearchInput;
