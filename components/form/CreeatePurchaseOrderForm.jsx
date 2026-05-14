"use client";

import Input from "../ui/input";
import SelectCustom from "../ui/select";
import { IconX, IconLoader, IconClipboardListFilled, IconPlus, IconTrash } from "@tabler/icons-react";
import { useForm, Controller, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { UseValidation } from "@/api/middleware/validation";
import { usePurchaseOrder } from "@/hooks/usePurchaseOrder";
import { useWarehouseFetch } from "@/hooks/useWarehouse";
import { useSupplierFetch } from "@/hooks/useSupplier";
import { useItemFetch } from "@/hooks/useItem";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function CreatePurchaseOrderForm({ className, onClick }) {
  const { handleCreate, isLoading } = usePurchaseOrder();
  const { warehouses } = useWarehouseFetch();
  const { suppliers } = useSupplierFetch();
  const { items } = useItemFetch();

  const router = useRouter();

  const [isOpenModal, setIsOpenModal] = useState(false);

  const {
    register,
    control,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(UseValidation.PURCHASE_ORDER_REGISTER),
    defaultValues: {
      warehouse_id: 0,
      supplier_id: 0,
      remarks: "",
      order_details: [],
    },
    mode: "onChange",
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "order_details",
  });

  const onSubmit = async (data) => {
    const isSuccess = await handleCreate(data);

    if (isSuccess) {
      reset();
      router.refresh();
    }
  };

  return (
    <>
      <div className={`relative bg-white dark:bg-zinc-800 mt-4 px-6 lg:px-16 py-12 rounded-lg ${className}`}>
        <button className="absolute top-4 right-8 cursor-pointer" onClick={onClick}>
          <IconX />
        </button>

        <h1 className="text-zinc-700 dark:text-zinc-200 font-medium">Create New Purchase Oder</h1>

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
                name="supplier_id"
                render={({ field }) => (
                  <SelectCustom
                    label="Supplier"
                    name="supplier_id"
                    placeholder="Select supplier"
                    required
                    options={suppliers.map((sp) => ({
                      label: sp.name,
                      value: sp.id,
                    }))}
                    value={field.value}
                    onChange={field.onChange}
                    error={errors.supplier_id}
                  />
                )}
              />
            </div>
          </div>

          <Input type="text" label="Remarks" placeholder="Add remarks for purchase order" required error={errors.remarks?.message} {...register("remarks")} />

          {/* ORDER DETAILS */}
          <div className="flex flex-col gap-2">
            <p className="text-sm font-medium text-zinc-700 dark:text-zinc-200">Order Details</p>

            <div className="border rounded-xl min-h-32 border-zinc-300 dark:border-zinc-600 bg-zinc-50 dark:bg-zinc-900/40 flex flex-col gap-3 p-4">
              {fields.length === 0 ? (
                <div className="flex flex-col items-center justify-center text-zinc-400 text-sm py-6">
                  <IconClipboardListFilled size={28} />
                  <p>Please add one or more item</p>
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  {fields.map((field, index) => {
                    const item = items.find((itm) => itm.id === field.item_id);

                    return (
                      <div key={field.id} className="flex items-center justify-between bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl p-3">
                        <div className="flex flex-col">
                          <p className="text-sm font-medium text-zinc-700 dark:text-zinc-100">{item?.item_name}</p>

                          <p className="text-xs text-zinc-400">Qty : {field.qty}</p>
                        </div>

                        <button type="button" onClick={() => remove(index)} className="p-2 rounded-lg text-red-600 hover:bg-red-200 transition-all cursor-pointer">
                          <IconTrash size={18} />
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}

              <button type="button" onClick={() => setIsOpenModal(true)} className="flex items-center justify-center gap-2 p-2 text-sm  bg-zinc-100 dark:bg-zinc-800 border border-zinc-400 dark:border-zinc-600 rounded-lg text-zinc-700 dark:text-zinc-200 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-all cursor-pointer">
                <IconPlus size={18} />
                Add Item
              </button>
            </div>
          </div>

          <button type="submit" className="w-full py-3 bg-sky-700 border-none rounded-lg text-sm font-medium text-white cursor-pointer mt-4 transition-all duration-200 ease-in-out hover:bg-sky-800 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center">
            {isLoading ? <IconLoader className="animate-spin [animation-duration:2s]" /> : "Create"}
          </button>
        </form>
      </div>

      {/* MODAL */}
      {isOpenModal && (
        <AddOrderDetailModal
          items={items}
          onClose={() => setIsOpenModal(false)}
          onSubmit={(data) => {
            append(data);
            setIsOpenModal(false);
          }}
        />
      )}
    </>
  );
}

function AddOrderDetailModal({ onClose, onSubmit, items }) {
  const {
    control,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      item_id: 0,
      qty: 1,
    },
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4 ">
      <div className="w-full max-w-md rounded-2xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 p-6 shadow-xl">
        <div className="flex items-center justify-between mb-5">
          <h1 className="text-lg font-semibold text-zinc-700 dark:text-zinc-100">Add Order Detail</h1>

          <button type="button" onClick={onClose} className="text-zinc-500 hover:text-zinc-800 dark:hover:text-white">
            <IconX />
          </button>
        </div>

        <form className="flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)}>
          <Controller
            control={control}
            name="item_id"
            render={({ field }) => (
              <SelectCustom
                label="Item"
                name="item_id"
                placeholder="Select item"
                required
                options={items.map((item) => ({
                  label: item.item_name,
                  value: item.id,
                }))}
                value={field.value}
                onChange={field.onChange}
                error={errors.item_id}
              />
            )}
          />

          <Input
            type="number"
            label="Quantity"
            placeholder="Input quantity"
            required
            error={errors.qty?.message}
            {...register("qty", {
              valueAsNumber: true,
            })}
          />

          <div className="flex items-center gap-3 mt-2 text-sm">
            <button type="button" onClick={onClose} className="w-full py-2 rounded-lg border border-zinc-300 dark:border-zinc-600 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-700 transition-all cursor-pointer">
              Cancel
            </button>

            <button type="submit" className="w-full py-2 rounded-lg bg-sky-700 text-white hover:bg-sky-800 transition-all cursor-pointer">
              Add Detail
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
