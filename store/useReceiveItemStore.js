import { create } from "zustand";
import { receiveItemService } from "@/service/receiveItemService";
import parsedError from "@/lib/parseZodError";

export const useReceiveItemStore = create((set) => ({
  receiveItems: [],
  receiveItemDetail: null,

  isFetching: false,
  fetchError: null,

  createReceiveItem: async (body) => {
    try {
      const response = await receiveItemService.create(body);
      const allReceiveItem = await receiveItemService.getAll();
      set({ receiveItems: allReceiveItem.data });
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

  getAllReceiveItem: async () => {
    set({ isFetching: true, fetchError: null });
    try {
      const response = await receiveItemService.getAll();
      set({ receiveItems: response.data, isFetching: false });
    } catch (error) {
      const message = parsedError(error.response.data?.err);
      set({ isFetching: false, fetchError: message });
    }
  },
}));
