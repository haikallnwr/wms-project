"use client";

import { useEffect } from "react";
import Input from "../ui/input";
import SelectCustom from "../ui/select";
import MultiSelect from "../ui/multiSelect";
import { IconX, IconLoader } from "@tabler/icons-react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { UseValidation } from "@/api/middleware/validation";
import { useInventory } from "@/hooks/useInventory";
import { useItemByWarehouse } from "@/hooks/useItem";
import { useWarehouseFetch } from "@/hooks/useWarehouse";
import { useRouter } from "next/navigation";

export default function AddUsedItemForm({ className, onClick }) {
  const { handleCreate, isLoading, refetch } = useInventory();
  const { warehouses } = useWarehouseFetch();
  const router = useRouter();

  const {
    register,
    control,
    reset,
    watch,
    setValue,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(UseValidation.ITEM_USED),
    defaultValues: {
      item_id: 0,
      remarks: "",
      qty: 0,
      warehouse_id: 0,
      reason: "",
    },
    mode: "onChange",
  });

  const selectedWarehouseId = watch("warehouse_id");
  const { itemByWarehouse } = useItemByWarehouse(selectedWarehouseId || null);

  // Reset item selection when warehouse changes
  useEffect(() => {
    setValue("item_id", 0);
  }, [selectedWarehouseId, setValue]);

  const onSubmit = async (data) => {
    const isSuccess = await handleCreate(data);

    if (isSuccess) {
      reset();
      router.refresh();
    }
  };
  return (
    <div className={`relative bg-zinc-50 dark:bg-zinc-800 px-6 lg:px-16 py-12 rounded-xl ${className}`}>
      <button className="absolute top-4 right-8 cursor-pointer hover:text-zinc-800 dark:hover:text-zinc-300" onClick={onClick}>
        <IconX />
      </button>
      <h1 className="text-zinc-700 dark:text-zinc-200 font-medium">Add Used Item</h1>
      <hr className="my-4 border-zinc-400/50" />
      <form className="flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)}>
        <div className="flex items-start gap-6">
          <div className="w-full">
            <Controller
              control={control}
              name="warehouse_id"
              render={({ field }) => (
                <SelectCustom
                  label="Warehouse"
                  name="warehouse_id"
                  placeholder="Select warehouse"
                  required
                  options={warehouses.map((wh) => ({
                    label: wh.name,
                    value: wh.id,
                  }))}
                  value={field.value}
                  onChange={field.onChange}
                  error={errors.warehouse_id}
                />
              )}
            />
          </div>
          <div className="w-full">
            <Controller
              control={control}
              name="item_id"
              render={({ field }) => (
                <SelectCustom
                  label="Item"
                  name="item_id"
                  placeholder={selectedWarehouseId ? "Select item" : "Select a warehouse first"}
                  required
                  disabled={!selectedWarehouseId}
                  options={(itemByWarehouse || []).map((i) => ({
                    label: i.item_name,
                    value: i.id,
                  }))}
                  value={field.value}
                  onChange={field.onChange}
                  error={errors.item_id}
                />
              )}
            />
          </div>
        </div>

        <div className="flex items-start gap-6">
          <div className="w-full">
            <Input type="number" label="Qty" placeholder="Input item quantity" min={0} required error={errors.qty?.message} {...register("qty", { valueAsNumber: true })} />
          </div>
          <div className="w-full">
            <Controller
              control={control}
              name="reason"
              render={({ field }) => (
                <SelectCustom
                  label="Reason"
                  name="reason"
                  placeholder="Select reason"
                  required
                  options={[
                    { label: "Human Error Plus", value: "HUMAN_ERROR_PLUS" },
                    { label: "Human Error Minus", value: "HUMAN_ERROR_MINUS" },
                    { label: "Item Usage", value: "PENGGUNAAN" },
                    { label: "Stock Addition", value: "PENAMBAHAN" },
                    { label: "Received Item", value: "RECEIVED_ITEM" },
                  ]}
                  value={field.value}
                  onChange={field.onChange}
                  error={errors.warehouse_id}
                />
              )}
            />
          </div>
        </div>
        <Input type="text" label="Remarks" placeholder="Input remarks" required error={errors.remarks?.message} {...register("remarks")} />

        <button type="submit" className="w-full py-3 bg-sky-700 border-none rounded-lg  text-sm font-medium  text-white cursor-pointer mt-4 transition-all duration-200 ease-in-out hover:bg-sky-800 disabled:opacity-60 disabled:cursor-not-allowed  flex items-center justify-center">
          {isLoading ? <IconLoader className="animate-spin [animation-duration:2s]" /> : "Create"}
        </button>
      </form>
    </div>
  );
}
