"use client";

import Input from "../ui/input";
import SelectCustom from "../ui/select";
import MultiSelect from "../ui/multiSelect";
import { IconX, IconLoader } from "@tabler/icons-react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { UseValidation } from "@/api/middleware/validation";
import { useItem, useItemFetch } from "@/hooks/useItem";
import { useCategoryFetch } from "@/hooks/useCategory";
import { useWarehouseFetch } from "@/hooks/useWarehouse";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function CreateItemForm({ className, onClick, mode = "create", item = null, handleCreate, handleUpdate, isLoading }) {
  const { category } = useCategoryFetch();
  const { warehouses } = useWarehouseFetch();
  const router = useRouter();

  const isUpdate = mode === "update";

  const { itemDetail } = useItemFetch(isUpdate ? item?.id : null);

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
      category_id: [],
      warehouse_ids: [],
      uom: "",
      begin_stock: 0,
    },
    mode: "onChange",
  });

  useEffect(() => {
    if (isUpdate && itemDetail) {
      reset({
        item_name: itemDetail.item_name,
        item_brand: itemDetail.item_brand,
        sku: itemDetail.sku,
        uom: itemDetail.uom,
        begin_stock: itemDetail.begin_stock,
        category_id: itemDetail.category_id,
        warehouse_ids: itemDetail.warehouses.map((w) => w.warehouse_id),
      });
    }
  }, [itemDetail, isUpdate, reset]);

  const onSubmit = async (data) => {
    const isSuccess = isUpdate ? await handleUpdate(item.id, data) : await handleCreate(data);

    if (isSuccess) {
      reset();
      router.refresh();
      if (onClick) onClick();
    }
  };
  return (
    <div className={` bg-white dark:bg-zinc-800 px-6 lg:px-16 py-12 rounded-lg ${className}`}>
      <button className="absolute top-8 right-8 cursor-pointer hover:text-zinc-800 dark:hover:text-zinc-300" onClick={onClick}>
        <IconX />
      </button>
      <h1 className="text-zinc-700 dark:text-zinc-200 font-medium"> {isUpdate ? "Update Item" : "Create New Item"}</h1>
      <hr className="my-4 border-zinc-400/50" />
      <form className="flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)}>
        <Input type="text" label="Item Name" placeholder="Input item name" required error={errors.item_name?.message} {...register("item_name")} />
        <Input type="text" label="Item Brand" placeholder="Input item brand" required error={errors.item_brand?.message} {...register("item_brand")} />
        <div className="flex items-start gap-6">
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
                  options={category.map((cat) => ({
                    label: cat.category_name,
                    value: cat.id,
                  }))}
                  value={field.value}
                  onChange={field.onChange}
                  error={errors.category_id}
                />
              )}
            />
          </div>
          <div className="w-full">
            <Input type="text" label="Product Code" placeholder="Input product code" required error={errors.sku?.message} {...register("sku")} />
          </div>
        </div>

        <div className="flex items-start gap-6">
          <div className="w-full">
            <Input type="text" label="UOM" placeholder="Input item UOM" required error={errors.uom?.message} {...register("uom")} />
          </div>
          <div className="w-full">
            <Input type="number" label="Begin Stock" placeholder="Input item Begin Stock" min={0} required error={errors.begin_stock?.message} {...register("begin_stock", { valueAsNumber: true })} />
          </div>
        </div>

        <Controller
          control={control}
          name="warehouse_ids"
          render={({ field }) => (
            <MultiSelect
              options={warehouses.map((wh) => ({
                label: wh.name,
                value: wh.id,
              }))}
              label="Warehouse"
              name="warehouse_ids"
              value={field.value}
              onChange={field.onChange}
              placeholder="Assign warehouse for item"
              error={errors.warehouse_ids}
            />
          )}
        />

        <button disabled={isLoading} type="submit" className="w-full py-3 bg-sky-700 border-none rounded-lg  text-sm font-medium  text-white cursor-pointer mt-4 transition-all duration-200 ease-in-out hover:bg-sky-800 disabled:opacity-60 disabled:cursor-not-allowed  flex items-center justify-center">
          {isLoading ? <IconLoader className="animate-spin [animation-duration:2s]" /> : isUpdate ? "Update" : "Create"}
        </button>
      </form>
    </div>
  );
}
