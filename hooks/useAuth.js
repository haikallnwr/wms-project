import { create } from "zustand";
import { authService } from "@/service/authService";
import { persist } from "zustand/middleware";
import parsedError from "@/lib/parseZodError";

export const useAuth = create(
  persist(
    (set) => ({
      user: null,
      isLoading: false,
      errorMsg: null,

      login: async (uname, password) => {
        set({ isLoading: true, errorMsg: null });
        try {
          const result = await authService.login(uname, password);

          set({
            user: result.data,
            isLoading: false,
          });

          return true;
        } catch (error) {
          set({
            errorMsg: parsedError(error?.response?.data?.err),
            isLoading: false,
          });
          return false;
        }
      },

      logout: () => {
        set({ user: null, errorMsg: null });
      },

      clearError: () => {
        set({ errorMsg: null });
      },
    }),
    {
      name: "user-storage",
      partialize: (state) => ({ user: state.user }),
    },
  ),
);
