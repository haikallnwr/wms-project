"use client";

import Input from "./ui/input";
import SelectCustom from "./ui/select";
import TextArea from "./ui/textarea";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { UseValidation } from "@/api/middleware/validation";
import { useWarehouse } from "@/hooks/useWarehouse";

export default function RegisterFormWarehouse() {
  const { handleCreate, isLoading } = useWarehouse();

  const {
    register,
    control,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(UseValidation.WAREHOUSE_REGISTER),
    defaultValues: {
      name: "",
      description: "",
      city: "",
      postal_code: "",
      address: "",
    },
    mode: "onChange",
  });

  const onSubmit = async (data) => {
    a;
    const isSuccess = await handleCreate(data);

    if (isSuccess) {
      reset();
    }
  };
  return (
    <div className="mt-6  px-6 py-8 bg-white shadow-sm rounded-lg">
      <h1>Register New Warehouse</h1>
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
            <Input type="text" label="Postal Code" placeholder="Postal Code of Warehouse" required error={errors.postal_code?.message} {...register("postal_code")} />
          </div>
        </div>
        <Input type="text" label="Address" placeholder="Address of Warehouse" required error={errors.address?.message} {...register("address")} />
        <TextArea type="text" label="Description" placeholder="Desricption about warehouse" required error={errors.description?.message} {...register("description")} />

        <button
          type="submit"
          className="w-full py-3 bg-emerald-700 border-none rounded-lg  text-sm font-medium tracking-[0.06em] text-white cursor-pointer mt-4 transition-all duration-200 ease-in-out shadow-[0_2px_8px_rgba(52,152,219,0.3)]  hover:-translate-y-px hover:shadow-[0_4px_12px_rgba(52,152,219,0.4)] active:translate-y-0 disabled:opacity-60 disabled:cursor-not-allowed  flex items-center justify-center"
        >
          Create
        </button>
      </form>
    </div>
  );
}
