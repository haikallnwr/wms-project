"use client";

import Select from "react-select";

export default function MultiSelectCustom({ options = [], label, name, value = [], onChange, placeholder, error }) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-medium text-zinc-700 dark:text-zinc-200">{label}</label>

      <Select
        isMulti
        instanceId={name}
        options={options}
        placeholder={placeholder}
        value={options.filter((option) => value.includes(option.value))}
        onChange={(selectedOptions) => {
          onChange(selectedOptions ? selectedOptions.map((option) => option.value) : []);
        }}
        classNames={{
          control: (state) =>
            `
              !min-h-[42px]
              !bg-transparent
              !rounded-lg
              !border
              !outline-none
              !px-1
              !transition-all !duration-200 !ease-in-out
              ${state.isFocused ? "!shadow-[0_0_0_3px_rgba(52,152,219,0.08)]" : "!shadow-none"}
              ${error ? "!border-red-500" : state.isFocused ? "!border-sky-700" : "!border-zinc-400 dark:!border-zinc-500"}
            `,

          menu: () =>
            `
              !rounded-lg
              !border
              !border-zinc-300
              dark:!border-zinc-600
              !bg-zinc-100
              dark:!bg-zinc-800
              !overflow-hidden
            `,

          option: (state) =>
            `
              !cursor-pointer
              !px-3
              !py-2
              !text-sm

              ${state.isSelected ? "!bg-zinc-200 dark:!bg-zinc-700 !text-zinc-700 dark:!text-zinc-400" : state.isFocused ? "!bg-zinc-200 dark:!bg-zinc-700 !text-zinc-700 dark:!text-zinc-200" : "!bg-white dark:!bg-zinc-800 !text-zinc-700 dark:!text-zinc-400"}
            `,

          placeholder: () => "!text-zinc-400 dark:!text-zinc-500 !text-sm",

          multiValue: () =>
            `
              !bg-zinc-200
              dark:!bg-zinc-700
              !rounded-md
              !px-1
            `,

          multiValueLabel: () =>
            `
              !text-zinc-700
              dark:!text-zinc-200
              !text-sm
            `,

          multiValueRemove: () =>
            `
              !text-zinc-500
              hover:!bg-red-500
              hover:!text-white
              !rounded-r-md
            `,

          input: () => "!text-zinc-700 dark:!text-zinc-200",

          indicatorSeparator: () => "!hidden",

          dropdownIndicator: () => "!text-zinc-400",
        }}
      />

      {error?.message && <p className="text-sm text-red-500 text-end">{error.message}</p>}
    </div>
  );
}
