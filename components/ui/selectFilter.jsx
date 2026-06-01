"use client";

import Select from "react-select";

export default function SelectFilter({ options = [], label, name, value, onChange, placeholder, error, disabled }) {
  return (
    <div className="flex flex-col gap-2 w-full md:w-48">
      {label && <label className="text-sm font-medium text-zinc-700 dark:text-zinc-200">{label}</label>}
      <Select
        instanceId={name}
        options={options}
        placeholder={placeholder}
        isDisabled={disabled}
        value={options.find((option) => option.value === value) || null}
        onChange={(option) => {
          onChange(option ? option.value : "");
        }}
        classNames={{
          control: (state) =>
            `
              !min-h-[46px]
              !bg-zinc-50
              dark:!bg-zinc-800
              !rounded-lg
              !border
              !outline-none
              !px-1
              !transition-all !duration-200 !ease-in-out
              ${state.isFocused ? "!shadow-[0_0_0_3px_rgba(52,152,219,0.08)]" : "!shadow-none"}
              ${error ? "!border-red-500" : state.isFocused ? "!border-sky-600" : "!border-zinc-300 dark:!border-zinc-600"}
            `,

          menu: () =>
            `
              !rounded-lg
              !border
              !border-zinc-300
              dark:!border-zinc-600
              !bg-zinc-50
              dark:!bg-zinc-800
              !overflow-hidden
            `,

          option: (state) =>
            `
              !cursor-pointer
              !px-3
              !py-2
              !text-sm
              ${state.isSelected ? "!bg-zinc-200 dark:!bg-zinc-700 !text-zinc-700 dark:!text-zinc-400" : state.isFocused ? "!bg-zinc-200 dark:!bg-zinc-700 !text-zinc-700 dark:!text-zinc-200" : "!bg-zinc-50 dark:!bg-zinc-800 !text-zinc-700 dark:!text-zinc-400"}
            `,

          placeholder: () => "!text-zinc-400 dark:!text-zinc-500 !text-sm",

          singleValue: () => "!text-sm !text-zinc-700 dark:!text-zinc-400",

          indicatorSeparator: () => "!hidden",

          dropdownIndicator: () => "!text-zinc-400",
        }}
      />

      {error?.message && <p className="text-sm text-red-500 text-end">{error.message}</p>}
    </div>
  );
}
