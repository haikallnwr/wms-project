"use client";

import Input from "../ui/input";
import { IconX, IconLoader } from "@tabler/icons-react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { UseValidation } from "@/api/middleware/validation";
import { useSupplier } from "@/hooks/useSupplier";

export default function RegisterSupplierForm({ className, onClick }) {
  const { handleCreate, isLoading } = useSupplier();

  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(UseValidation.SUPPLIER_REGISTER),
    defaultValues: {
      name: "",
      city: "",
      postal_code: "",
      address: "",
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
    <div className={`relative bg-white dark:bg-zinc-800 px-6 lg:px-16 py-12 rounded-lg ${className}`}>
      <button className="absolute top-8 right-8 cursor-pointer hover:text-zinc-800 dark:hover:text-zinc-300" onClick={onClick}>
        <IconX />
      </button>
      <h1 className="text-zinc-700 dark:text-zinc-200 font-medium">Register New Supplier</h1>
      <hr className="my-4 border-zinc-400/50" />
      <form className="flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)}>
        <Input type="text" label="Supplier Name" placeholder="Input supplier name" required error={errors.name?.message} {...register("name")} />
        <Input type="text" label="Address" placeholder="Input supplier address" required error={errors.address?.message} {...register("address")} />
        <div className="flex items-start gap-6">
          <div className="w-full">
            <Input type="text" label="City" placeholder="Input supplier city" required error={errors.city?.message} {...register("city")} />
          </div>
          <div className="w-full">
            <Input type="text" label="Postal Code" placeholder="Input supplier postal code" required error={errors.postal_code?.message} {...register("postal_code")} />
          </div>
        </div>

        <button type="submit" className="w-full py-3 bg-sky-700 border-none rounded-lg  text-sm font-medium  text-white cursor-pointer mt-4 transition-all duration-200 ease-in-out hover:bg-sky-800 disabled:opacity-60 disabled:cursor-not-allowed  flex items-center justify-center">
          {isLoading ? <IconLoader className="animate-spin [animation-duration:2s]" /> : "Create"}
        </button>
      </form>
    </div>
  );
}
