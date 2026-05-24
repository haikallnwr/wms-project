import { create } from "zustand";
import { receiveItemService } from "@/service/receiveItemService";
import parsedError from "@/lib/parseZodError";

export const useReceiveItemStore = create((set, get) => ({
  receiveItems: [],
  receiveItemDetail: null,
  pagination: null,

  isFetching: false,
  fetchError: null,

  createReceiveItem: async (body) => {
    try {
      const response = await receiveItemService.create(body);
      await get().getAllReceiveItem();
      return { success: true, data: response.data, message: response.metadata.mesg };
    } catch (error) {
      const message = parsedError(error.response.data?.err);
      return { success: false, error: message };
    }
  },

  getReceiveItemDetail: async (id) => {
    set({ isFetching: true, fetchError: null, receiveItemDetail: null });

    try {
      const response = await receiveItemService.getDetail(id);
      set({ isFetching: false, receiveItemDetail: response.data });
    } catch (error) {
      const message = parsedError(error.response.data?.err);
      set({ fetchError: message, isFetching: false });
    }
  },

  getAllReceiveItem: async (params = {}) => {
    set({ isFetching: true, fetchError: null });
    try {
      const response = await receiveItemService.getAll(params);
      set({ receiveItems: response.data, pagination: response.pagination, isFetching: false });
    } catch (error) {
      const message = parsedError(error.response.data?.err);
      set({ isFetching: false, fetchError: message });
    }
  },
}));
