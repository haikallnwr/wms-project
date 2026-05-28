"use client";

import { toast } from "sonner";

import Input from "../../ui/input";
import SelectCustom from "../../ui/select";
import { IconX, IconLoader, IconClipboardListFilled, IconPlus, IconTrash } from "@tabler/icons-react";
import { useForm, Controller, useFieldArray, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { UseValidation } from "@/api/middleware/validation";
import { useReceiveItem } from "@/hooks/useReceiveItem";
import { usePurchaseOrderFetch, usePurchaseOrderActiveFetch } from "@/hooks/usePurchaseOrder";
import { useItemFetch } from "@/hooks/useItem";
import { useRouter } from "next/navigation";
import { useState } from "react";
import AddItemForm from "@/components/form/receiveItem/AddItemForm";

export default function CreateReceiveItemForm({ className, onClick }) {
  const { handleCreate, isLoading } = useReceiveItem();
  const { activePurchaseOrders } = usePurchaseOrderActiveFetch();
  const { items } = useItemFetch();

  const router = useRouter();

  const [isDetailFormOpen, setIsDetailFormOpen] = useState(false);

  const {
    register,
    control,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(UseValidation.RECEIVE_ITEM_REGISTER),
    defaultValues: {
      purchase_order_id: 0,
      receive_date: 0,
      remarks: "",
      items: [],
    },
    mode: "onChange",
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "items",
  });

  const selectedPoId = useWatch({
    control,
    name: "purchase_order_id",
  });

  const { purchaseOrderDetail } = usePurchaseOrderFetch(selectedPoId);

  const onSubmit = async (data) => {
    const payload = {
      ...data,
      receive_date: data.receive_date.toISOString().split("T")[0],
      po_id: Number(data.po_id),
    };
    const isSuccess = await handleCreate(payload);

    if (isSuccess) {
      reset();
      router.refresh();
      if (onClick) onClick();
    }
  };

  return (
    <div className="overflow-x-hidden">
      <div className={`relative bg-white dark:bg-zinc-800 px-6 lg:px-16 py-12 rounded-lg ${className}`}>
        <button className="absolute top-8 right-8 cursor-pointer hover:text-zinc-800 dark:hover:text-zinc-300" onClick={onClick}>
          <IconX />
        </button>

        <h1 className="text-zinc-700 dark:text-zinc-200 text-xl font-medium">Create New Receive Items</h1>

        <hr className="my-6 border-zinc-400" />

        <form className="flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)}>
          <div className="flex items-start gap-6">
            <div className="w-full">
              <Controller
                control={control}
                name="purchase_order_id"
                render={({ field }) => (
                  <SelectCustom
                    label="Purchase Order"
                    name="purchase_order_id"
                    placeholder="Select purchase order"
                    required
                    options={activePurchaseOrders.map((po) => ({
                      label: po.code,
                      value: po.id,
                    }))}
                    value={field.value}
                    onChange={field.onChange}
                    error={errors.purchase_order_id}
                  />
                )}
              />
            </div>

            <div className="w-full">
              <Input type="date" label="Receive Date" placeholder="Set date of received items" required error={errors.receive_date?.message} {...register("receive_date")} />
            </div>
          </div>

          <Input type="text" label="Remarks" placeholder="Add remarks for purchase order" required error={errors.remarks?.message} {...register("remarks")} />

          {/* Item Received*/}
          <div className="flex flex-col gap-2">
            <p className="text-sm font-medium text-zinc-700 dark:text-zinc-200">Items</p>

            <div className="border rounded-xl min-h-32 border-zinc-300 dark:border-zinc-600 bg-zinc-50 dark:bg-zinc-900/40 flex flex-col gap-3 p-4">
              {fields.length === 0 ? (
                <div className="flex flex-col items-center justify-center text-zinc-400 text-sm py-6">
                  <IconClipboardListFilled size={28} />
                  <p>Please add one or more item</p>
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  {fields.map((field, index) => {
                    const item = purchaseOrderDetail?.order_details?.find((itm) => itm.item_id === field.item_id);

                    return (
                      <div key={field.id} className="flex items-center justify-between bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl p-3">
                        <div className="flex flex-col">
                          <p className="text-sm font-medium text-zinc-700 dark:text-zinc-100">{item?.item_name}</p>

                          <p className="text-xs text-zinc-400">Qty : {field.receive_qty}</p>
                        </div>

                        <button type="button" onClick={() => remove(index)} className="p-2 rounded-lg text-red-600 hover:bg-red-200 transition-all cursor-pointer">
                          <IconTrash size={18} />
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}

              <button
                type="button"
                onClick={() => {
                  if (!selectedPoId) {
                    toast.error("Alert", { description: "Please select a purchase order first", position: "top-center" });
                    return;
                  }
                  setIsDetailFormOpen(true);
                }}
                className="flex items-center justify-center gap-2 p-2 text-sm  bg-zinc-100 dark:bg-zinc-800 border border-zinc-400 dark:border-zinc-600 rounded-lg text-zinc-700 dark:text-zinc-200 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-all cursor-pointer"
              >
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

      {/* Item Received Form */}
      <div>
        {isDetailFormOpen && <div className="fixed top-0 left-0 right-0 bottom-0 bg-zinc-400/20 backdrop-blur-xs z-40" />}

        <div className={`fixed top-0 right-0 lg:w-1/2 w-full z-50 transition-all duration-300 ease-in-out origin-top ${isDetailFormOpen ? "opacity-100 translate-x-0" : "opacity-0 translate-x-full"}`}>
          <AddItemForm
            className="h-screen overflow-y-auto"
            items={purchaseOrderDetail?.order_details || []}
            onClick={() => setIsDetailFormOpen(false)}
            onSubmit={(data) => {
              append(data);
              setIsDetailFormOpen(false);
            }}
            onSubmitAndAdd={(data) => {
              append(data);
            }}
          />
        </div>
      </div>
    </div>
  );
}
