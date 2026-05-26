import { create } from "zustand";
import { userService } from "@/service/userService";
import parsedError from "@/lib/parseZodError";

export const useUserStore = create((set) => ({
  users: [],
  userDetail: null,

  isFetching: false,
  fetchError: null,

  registerUser: async (body) => {
    try {
      const response = await userService.register(body);

      const allUsers = await userService.getAll();

      set({ users: allUsers.data });

      return { success: true, data: response.data };
    } catch (error) {
      const message = parsedError(error.response?.err);

      return { success: false, error: message };
    }
  },

  getUsers: async () => {
    set({
      isFetching: true,
      fetchError: null,
    });

    try {
      const response = await userService.getAll();

      set({
        users: response.data,
        isFetching: false,
      });

      return {
        success: true,
        data: response.data,
      };
    } catch (error) {
      const message = parsedError(error.response?.err);

      set({
        fetchError: message,
        isFetching: false,
      });

      return {
        success: false,
        error: message,
      };
    }
  },

  getUserDetail: async (id) => {
    set({
      isFetching: true,
      fetchError: null,
      userDetail: null,
    });

    try {
      const response = await userService.getDetail(id);

      set({
        userDetail: response.data,
        isFetching: false,
      });

      return {
        success: true,
        data: response.data,
      };
    } catch (error) {
      const message = parsedError(error.response?.err);

      set({
        fetchError: message,
        isFetching: false,
      });

      return {
        success: false,
        error: message,
      };
    }
  },

  updateUser: async (id, body) => {
    try {
      const response = await userService.update(id, body);

      const allUsers = await userService.getAll();

      set({
        users: allUsers.data,
      });

      return {
        success: true,
        data: response.data,
      };
    } catch (error) {
      const message = parsedError(error.response?.err);

      return {
        success: false,
        error: message,
      };
    }
  },
}));