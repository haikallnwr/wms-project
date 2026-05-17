"use client";

import Input from "../ui/input";
import SelectCustom from "../ui/select";
import { IconX, IconLoader } from "@tabler/icons-react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { UseValidation } from "@/api/middleware/validation";
import { useUser } from "@/hooks/useUser";

export default function RegisterUserForm({ className, onClick }) {
  const { handleCreate, isLoading } = useUser();

  const {
    register,
    reset,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(UseValidation.USER_REGISTER),
    defaultValues: {
      full_name: "",
      uname: "",
      password: "",
      city: "",
      role: "",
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
    <div className={` bg-white dark:bg-zinc-800 px-6 lg:px-16 py-12 rounded-xl ${className}`}>
      <button className="absolute top-8 right-8 cursor-pointer hover:text-zinc-800 dark:hover:text-zinc-300" onClick={onClick}>
        <IconX />
      </button>
      <h1 className="text-zinc-700 dark:text-zinc-200 font-medium">Register New User</h1>
      <hr className="my-4 border-zinc-400/50" />
      <form className="flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)}>
        <Input type="text" label="Full Name" placeholder="Input user full name" required error={errors.full_name?.message} {...register("full_name")} />
        <Input type="text" label="User Name" placeholder="Input user name" required error={errors.uname?.message} {...register("uname")} />
        <Input type="text" label="Password" placeholder="Input password" required error={errors.password?.message} {...register("password")} />
        <Input type="text" label="City" placeholder="Input city" required error={errors.city?.message} {...register("city")} />
        <Controller
          control={control}
          name="role"
          render={({ field }) => (
            <SelectCustom
              label="Role"
              name="role"
              Placeholder="Select role for user"
              required
              options={[
                { label: "Administrator", value: "ADMINISTRATOR" },
                { label: "Logistic", value: "LOGISTIK" },
              ]}
              value={field.value}
              onChange={field.onChange}
              error={errors.role}
            />
          )}
        ></Controller>

        <button type="submit" className="w-full py-3 bg-sky-700 border-none rounded-lg  text-sm font-medium  text-white cursor-pointer mt-4 transition-all duration-200 ease-in-out hover:bg-sky-800 disabled:opacity-60 disabled:cursor-not-allowed  flex items-center justify-center">
          {isLoading ? <IconLoader className="animate-spin [animation-duration:2s]" /> : "Create"}
        </button>
      </form>
    </div>
  );
}
