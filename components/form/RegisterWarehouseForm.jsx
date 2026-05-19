"use client";

import Input from "../ui/input";
import SelectCustom from "../ui/select";
import TextArea from "../ui/textarea";
import { IconX, IconLoader } from "@tabler/icons-react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { UseValidation } from "@/api/middleware/validation";
import { useWarehouse } from "@/hooks/useWarehouse";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function RegisterWarehouseForm({ className, onClick, mode = "create", warehouse = null, handleCreate: externalCreate, handleUpdate: externalUpdate, isLoading: externalLoading }) {
  const { handleCreate: hookCreate, isLoading: hookLoading } = useWarehouse();
  const router = useRouter();

  const isUpdate = mode === "update";
  const handleCreate = externalCreate || hookCreate;
  const handleUpdate = externalUpdate;
  const isLoading = externalLoading !== undefined ? externalLoading : hookLoading;

  const {
    register,
    control,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(isUpdate ? UseValidation.WAREHOUSE_UPDATE : UseValidation.WAREHOUSE_REGISTER),
    defaultValues: {
      name: "",
      description: "",
      city: "",
      postal_code: "",
      address: "",
    },
    mode: "onChange",
  });

  useEffect(() => {
    if (isUpdate && warehouse) {
      reset({
        name: warehouse.name,
        description: warehouse.description,
        city: warehouse.city,
        postal_code: warehouse.postal_code,
        address: warehouse.address,
      });
    } else if (!isUpdate) {
      reset({
        name: "",
        description: "",
        city: "",
        postal_code: "",
        address: "",
      });
    }
  }, [warehouse, isUpdate, reset]);

  const onSubmit = async (data) => {
    const isSuccess = isUpdate ? await handleUpdate(warehouse.id, data) : await handleCreate(data);

    if (isSuccess) {
      reset();
      router.refresh();
      onClick();
    }
  };
  return (
    <div className={`relative bg-white dark:bg-zinc-800 px-6 lg:px-16 py-12 rounded-lg ${className}`}>
      <button className="absolute top-8 right-8 cursor-pointer hover:text-zinc-800 dark:hover:text-zinc-300" onClick={onClick}>
        <IconX />
      </button>
      <h1 className="text-zinc-700 dark:text-zinc-200 font-medium">{isUpdate ? "Update Warehouse" : "Register New Warehouse"}</h1>
      <hr className="my-4 border-zinc-400/50" />
      <form className="flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)}>
        <Input type="text" label="Name" placeholder="Input warehouse name" required error={errors.name?.message} {...register("name")} />
        <div className="flex items-center gap-6">
          <div className="w-full">
            <Controller
              control={control}
              name="city"
              render={({ field }) => (
                <SelectCustom
                  label="City"
                  name="city"
                  placeholder="Select city"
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
                  error={errors.city}
                />
              )}
            />
          </div>
          <div className="w-full">
            <Input type="text" label="Postal Code" placeholder="Postal code of Warehouse" required error={errors.postal_code?.message} {...register("postal_code")} />
          </div>
        </div>

        <Input type="text" label="Address" placeholder="Address of Warehouse" required error={errors.address?.message} {...register("address")} />
        <TextArea type="text" label="Description" placeholder="Desricption about warehouse" required error={errors.description?.message} {...register("description")} />

        <button type="submit" className="w-full py-3 bg-sky-700 border-none rounded-lg  text-sm font-medium  text-white cursor-pointer mt-4 transition-all duration-200 ease-in-out hover:bg-sky-800 disabled:opacity-60 disabled:cursor-not-allowed  flex items-center justify-center">
          {isLoading ? <IconLoader className="animate-spin [animation-duration:2s]" /> : isUpdate ? "Update" : "Create"}
        </button>
      </form>
    </div>
  );
}
