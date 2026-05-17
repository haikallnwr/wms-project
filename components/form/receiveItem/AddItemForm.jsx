"use client";

import Input from "@/components/ui/input";
import SelectCustom from "@/components/ui/select";
import { IconX } from "@tabler/icons-react";
import { useState } from "react";
import { useForm, Controller } from "react-hook-form";

export default function AddItemForm({ className, onClick, onSubmit, onSubmitAndAdd, items }) {
  const {
    control,
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      item_id: 0,
      qty: 0,
      remarks: "",
    },
  });

  const [submitType, setSubmitType] = useState("");

  const handleAddItem = (data) => {
    if (submitType === "save") {
      onSubmit(data);
      reset();
      onClick();
    }

    if (submitType === "addMore") {
      onSubmitAndAdd(data);
      reset();
      return;
    }
  };

  return (
    <div className={`relative bg-white dark:bg-zinc-800 overflow-hidden px-6 lg:px-16 py-12 rounded-lg ${className}`}>
      <button className="absolute top-8 right-8 cursor-pointer hover:text-zinc-800 dark:hover:text-zinc-300" onClick={onClick}>
        <IconX />
      </button>

      <h1 className="text-zinc-700 dark:text-zinc-200 font-medium">Add Received Items</h1>

      <hr className="my-4 border-zinc-400/50" />

      <form className="flex flex-col gap-4" onSubmit={handleSubmit(handleAddItem)}>
        <Controller
          control={control}
          name="item_id"
          rules={{
            validate: (value) => value !== 0 || "Item must be selected",
          }}
          render={({ field }) => (
            <SelectCustom
              label="Item"
              name="item_id"
              placeholder="Select item"
              required
              options={items.map((item) => ({
                label: item.item_name,
                value: item.item_id,
              }))}
              value={field.value}
              onChange={field.onChange}
              error={errors.item_id?.message}
            />
          )}
        />

        <Input
          type="number"
          label="Quantity"
          placeholder="Input quantity"
          min={1}
          required
          error={errors.receive_qty?.message}
          {...register("receive_qty", {
            valueAsNumber: true,

            required: "Quantity is required",

            min: {
              value: 1,
              message: "Minimum quantity is 1",
            },
          })}
        />
        <Input type="text" label="Remarks" placeholder="Add remarks for received items" required error={errors.remarks?.message} {...register("remarks")} />

        <div className="flex flex-col md:flex-row items-center gap-3 mt-2 text-sm">
          <button
            type="button"
            onClick={() => {
              onClick();
              reset();
            }}
            className="order-3 md:order-1 w-full py-2 rounded-lg border border-zinc-300 dark:border-zinc-600 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-all cursor-pointer"
          >
            Cancel
          </button>

          <button type="submit" onClick={() => setSubmitType("addMore")} className="order-2 w-full py-2 rounded-lg bg-emerald-700 text-white hover:bg-emerald-800 transition-all cursor-pointer">
            Save & Add New Item
          </button>
          <button type="submit" onClick={() => setSubmitType("save")} className="order-1 md:order-3 w-full py-2 rounded-lg bg-sky-700 text-white hover:bg-sky-800 transition-all cursor-pointer">
            Save Item
          </button>
        </div>
      </form>
    </div>
  );
}
