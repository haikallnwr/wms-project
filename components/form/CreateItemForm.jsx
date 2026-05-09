"use client";

import Input from "../ui/input";
import SelectCustom from "../ui/select";
import MultiSelect from "../ui/multiSelect";
import TextArea from "../ui/textarea";
import { IconX, IconLoader } from "@tabler/icons-react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { UseValidation } from "@/api/middleware/validation";
import { useItem } from "@/hooks/useItem";

export default function CreateItemForm({ className, onClick }) {
  const { handleCreate, isLoading } = useItem();

  const {
    register,
    control,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(UseValidation.ITEM_REGISTER),
    defaultValues: {
      item_name: "",
      item_brand: "",
      sku: "",
      category_id: "",
      warehouse_ids: "",
      uom: "",
      begin_stock: 0,
    },
    mode: "onChange",
  });

  const onSubmit = async (data) => {
    const isSuccess = await handleCreate(data);

    if (isSuccess) {
      reset();
    }
  };
  return (
    <div className={`relative bg-white dark:bg-zinc-800 mt-4 px-6 lg:px-16 py-12 rounded-lg ${className}`}>
      <button className="absolute top-4 right-8 cursor-pointer" onClick={onClick}>
        <IconX />
      </button>
      <h1 className="text-zinc-700 dark:text-zinc-200 font-medium">Create New Item</h1>
      <hr className="my-4 border-zinc-400/50" />
      <form className="flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)}>
        <Input type="text" label="Item Name" placeholder="Input item name" required error={errors.name?.message} {...register("item_name")} />
        <Input type="text" label="Item Brand" placeholder="Input item brand" required error={errors.name?.message} {...register("item_brand")} />
        <div className="flex items-center gap-6">
          <div className="w-full">
            <Controller
              control={control}
              name="category_id"
              render={({ field }) => (
                <SelectCustom
                  label="Category"
                  name="category_id"
                  placeholder="Select category"
                  required
                  options={[
                    {
                      label: "Bekasi",
                      value: "Bekasi",
                    },
                    {
                      label: "Jakarta",
                      value: "Jakarta",
                    },
                    {
                      label: "Bandung",
                      value: "Bandung",
                    },
                  ]}
                  value={field.value}
                  onChange={field.onChange}
                  error={errors.category_id}
                />
              )}
            />
          </div>
          <div className="w-full">
            <Input type="text" label="Stock Keeping Unit" placeholder="Input item SKU" required error={errors.name?.message} {...register("sku")} />
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="w-full">
            <Input type="text" label="UOM" placeholder="Input item UOM" required error={errors.name?.message} {...register("uom")} />
          </div>
          <div className="w-full">
            <Input type="number" label="Begin Stock" placeholder="Input item Begin Stock" min={0} required error={errors.name?.message} {...register("begin_stock")} />
          </div>
        </div>

        <Controller
          control={control}
          name="warehouse_ids"
          render={({ field }) => (
            <MultiSelect
              options={[
                { value: 1, label: "Warehouse 1" },
                { value: 2, label: "Warehouse 2" },
                { value: 3, label: "Warehouse 3" },
                { value: 4, label: "Warehouse 4" },
                { value: 5, label: "Warehouse 5" },
              ]}
              label="Warehouse"
              name="warehouse_ids"
              value={field.value}
              onChange={field.onChange}
              placeholder="Assign warehouse for item"
              error={errors.warehouse}
            />
          )}
        />

        <button type="submit" className="w-full py-3 bg-sky-700 border-none rounded-lg  text-sm font-medium  text-white cursor-pointer mt-4 transition-all duration-200 ease-in-out hover:bg-sky-800 disabled:opacity-60 disabled:cursor-not-allowed  flex items-center justify-center">
          {isLoading ? <IconLoader className="animate-spin [animation-duration:2s]" /> : "Create"}
        </button>
      </form>
    </div>
  );
}
