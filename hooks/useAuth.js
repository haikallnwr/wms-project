import { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import parsedError from "@/lib/parseZodError";
import { toast } from "sonner";

export const useLogin = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);
  const router = useRouter();

  const loginUser = async (uname, password) => {
    setIsLoading(true);
    setErrorMsg(null);

    const result = await signIn("credentials", {
      uname,
      password,
      redirect: false,
    });

    if (result?.error) {
      setErrorMsg(parsedError(result.error));
      setIsLoading(false);
      return false;
    } else {
      toast.success("Login successful", {
        description: "Welcome to the Warehouse Management System.",
        position: "top-center",
      });
      router.push("/home");
      router.refresh();
      return true;
    }
  };

  const clearError = () => setErrorMsg(null);

  return {
    loginUser,
    isLoading,
    errorMsg,
    clearError,
  };
};
