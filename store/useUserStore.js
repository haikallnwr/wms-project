import { create } from "zustand";
import { userService } from "@/service/userService";
import parsedError from "@/lib/parseZodError";

export const useUserStore = create((set) => ({
  suppliers: [],
  supplierDetail: null,

  isFetching: false,
  fetchError: null,

  registerUser: async (body) => {
    try {
      const response = await userService.register(body);
      return { success: true, data: response.data };
    } catch (error) {
      const message = parsedError(error.response?.err);
      return { success: false, error: message };
    }
  },
}));
