"use client";

import Select from "react-select";

export default function SelectCustom({ options = [], label, name, value, onChange, placeholder, error }) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-medium text-zinc-700">{label}</label>
      <Select
        instanceId={name}
        options={options}
        placeholder={placeholder}
        value={options.find((option) => option.value === value) || null}
        onChange={(option) => {
          onChange(option ? option.value : null);
        }}
        classNames={{
          control: (state) =>
            `
              !bg-transparent
              !rounded-lg
              !border
              !shadow-none
              !outline-none
              !px-1
              ${error ? "!border-red-500" : state.isFocused ? "!border-emerald-700" : "!border-zinc-400"}
            `,

          menu: () =>
            `
              !rounded-lg
              !border
              !border-zinc-300
              !overflow-hidden
            `,

          option: (state) =>
            `
              !cursor-pointer
              !px-3
              !py-2
              !text-sm
              ${state.isSelected ? "!bg-zinc-400/25 !text-black" : state.isFocused ? "!bg-zinc-100 !text-black" : "!bg-white !text-zinc-700"}
            `,

          placeholder: () => "!text-zinc-400 !text-sm",

          singleValue: () => "!text-sm",

          indicatorSeparator: () => "!hidden",

          dropdownIndicator: () => "!text-zinc-400",
        }}
      />

      {error?.message && <p className="text-sm text-red-500 text-end">{error.message}</p>}
    </div>
  );
}
