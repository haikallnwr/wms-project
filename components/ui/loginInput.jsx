"use client";

import { forwardRef } from "react";

const LoginInput = forwardRef(({ label, icon: Icon, error, type = "text", endAdornment, ...props }, ref) => {
  return (
    <div className="mb-5">
      <label className="block text-sm font-medium tracking-[0.04em] text-zinc-500 dark:text-zinc-400 mb-2">{label}</label>
      <div className="relative flex items-center">
        <p className={`${!error && "hidden"} absolute -top-8 right-0 text-red-500 text-sm mt-1`}>{error}</p>

        <span className="absolute left-3.5 text-zinc-500 dark:text-zinc-400 pointer-events-none flex items-center">
          <Icon size={18} />
        </span>
        <input
          ref={ref}
          type={type}
          className={`w-full text-sm py-3 pr-3.5 pl-11 border ${error ? "border-red-600" : "border-zinc-400 dark:border-zinc-500"} rounded-lg text-md text-zinc-700 dark:text-zinc-400 outline-none placeholder:text-zinc-500 transition-all duration-200 ease-in-out placeholder:opacity-60 focus:border-[#3498DB] focus:shadow-[0_0_0_3px_rgba(52,152,219,0.08)]`}
          {...props}
        />
        {endAdornment}
      </div>
    </div>
  );
});

LoginInput.displayName = "LoginInput";
export default LoginInput;
