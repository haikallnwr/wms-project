"use client";

import { useEffect, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { itemService } from "@/service/itemService";
import { supplierService } from "@/service/supplierService";
import { warehouseService } from "@/service/warehouseService";
import MultiSelectCustom from "../ui/multiSelect";
import { IconX } from "@tabler/icons-react";
import { toast } from "sonner";

export default function ReportFilterReceiveItemSidebar({ onProcess, isOpen, onToggle }) {
  const [items, setItems] = useState([]);
  const [warehouses, setWarehouses] = useState([]);
  const [suppliers, setSuppliers] = useState([]);

  const { register, handleSubmit, reset, setValue, control } = useForm({
    defaultValues: {
      from_date: "",
      to_date: "",
      item_ids: [],
      warehouse_ids: [],
      supplier_ids: [],
    },
  });

  const selectedItemIds = useWatch({ control, name: "item_ids" }) ?? [];
  const selectedWarehouseIds = useWatch({ control, name: "warehouse_ids" }) ?? [];
  const selectedSupplierIds = useWatch({ control, name: "supplier_ids" }) ?? [];

  useEffect(() => {
    fetchItems();
    fetchWarehouses();
    fetchSuppliers();
  }, []);

  const fetchItems = async () => {
    const response = await itemService.getAll();
    setItems(response.data || []);
  };

  const fetchWarehouses = async () => {
    const response = await warehouseService.getAll();
    setWarehouses(response.data || []);
  };

  const fetchSuppliers = async () => {
    const response = await supplierService.getAll();
    setSuppliers(response.data || []);
  };

  const onSubmit = (data) => {
    if (!data.from_date || !data.to_date) {
      toast.error("Alert", { description: "From date and To date are required", position: "top-center" });
      return;
    }

    const payload = { from_date: data.from_date, to_date: data.to_date };

    if (data.item_ids?.length > 0) {
      payload.item_ids = data.item_ids;
    }

    if (data.warehouse_ids?.length > 0) {
      payload.warehouse_ids = data.warehouse_ids;
    }

    if (data.supplier_ids?.length > 0) {
      payload.supplier_ids = data.supplier_ids;
    }

    onProcess(payload);
    onToggle();
  };

  const handleReset = () => {
    reset({
      from_date: "",
      to_date: "",
      item_ids: [],
      warehouse_ids: [],
      supplier_ids: [],
    });
    onProcess(null);
  };

  return (
    <div className={`bg-white dark:bg-zinc-800 px-6 lg:px-16 py-12 rounded-lg h-full overflow-y-auto`}>
      <button className="absolute top-4 right-8 cursor-pointer" onClick={onToggle}>
        <IconX />
      </button>
      <h1 className="text-zinc-700 dark:text-zinc-200 font-medium">Filter Report</h1>
      <hr className="my-4 border-zinc-400/50" />
      <form className="flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)}>
        <div className="flex items-start gap-6">
          <div className="w-full">
            <label className="block text-sm font-medium text-zinc-600 dark:text-zinc-300 mb-1">
              From Date <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              {...register("from_date")}
              onClick={(e) => e.target.showPicker?.()}
              className="w-full px-3 py-2.5 text-sm text-zinc-700 dark:text-zinc-200 bg-zinc-50 dark:bg-zinc-700 border border-zinc-300 dark:border-zinc-600 rounded-lg
                         transition-all duration-200 outline-none appearance-none cursor-pointer
                         hover:border-zinc-400 focus:border-sky-500 focus:ring-2 focus:ring-sky-100
                         [&::-webkit-calendar-picker-indicator]:opacity-0 [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:inset-0 [&::-webkit-calendar-picker-indicator]:w-full [&::-webkit-calendar-picker-indicator]:cursor-pointer"
            />
          </div>
          <div className="w-full">
            <label className="block text-sm font-medium text-zinc-600 dark:text-zinc-300 mb-1">
              To Date <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              {...register("to_date")}
              onClick={(e) => e.target.showPicker?.()}
              className="w-full px-3 py-2.5 text-sm text-zinc-700 dark:text-zinc-200 bg-zinc-50 dark:bg-zinc-700 border border-zinc-300 dark:border-zinc-600 rounded-lg
                         transition-all duration-200 outline-none appearance-none cursor-pointer
                         hover:border-zinc-400 focus:border-sky-500 focus:ring-2 focus:ring-sky-100
                         [&::-webkit-calendar-picker-indicator]:opacity-0 [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:inset-0 [&::-webkit-calendar-picker-indicator]:w-full [&::-webkit-calendar-picker-indicator]:cursor-pointer"
            />
          </div>
        </div>

        <MultiSelectCustom
          label="Items"
          name="item_ids"
          placeholder="Select items..."
          options={items.map((item) => ({
            value: item.id,
            label: item.item_name,
          }))}
          value={selectedItemIds}
          onChange={(vals) => setValue("item_ids", vals)}
        />

        <MultiSelectCustom
          label="Warehouses"
          name="warehouse_ids"
          placeholder="Select warehouse..."
          options={warehouses.map((item) => ({
            value: item.id,
            label: item.name,
          }))}
          value={selectedWarehouseIds}
          onChange={(vals) => setValue("warehouse_ids", vals)}
        />

        <MultiSelectCustom
          label="Supplier"
          name="supplier_ids"
          placeholder="Select supplier..."
          options={suppliers.map((item) => ({
            value: item.id,
            label: item.name,
          }))}
          value={selectedSupplierIds}
          onChange={(vals) => setValue("supplier_ids", vals)}
        />

        <div className="flex items-center gap-3 mt-4">
          <button type="button" onClick={handleReset} className="flex-1 py-3 border border-zinc-300 dark:border-zinc-600 rounded-lg text-sm font-medium text-zinc-700 dark:text-zinc-200 cursor-pointer transition-all duration-200 ease-in-out hover:bg-zinc-50 dark:hover:bg-zinc-700">
            Reset
          </button>
          <button type="submit" className="flex-1 py-3 bg-sky-700 border-none rounded-lg text-sm font-medium text-white cursor-pointer transition-all duration-200 ease-in-out hover:bg-sky-800">
            Process Report
          </button>
        </div>
      </form>
    </div>
  );
}
