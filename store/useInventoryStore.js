import { create } from "zustand";
import { inventoryService } from "@/service/inventoryService";
import parsedError from "@/lib/parseZodError";

export const useInventoryStore = create((set, get) => ({
  usedItems: [],

  receiveItemDetail: null,
  fetchError: null,
  pagination: null,
  isFetching: false,

  addUseItem: async (body) => {
    try {
      const response = await inventoryService.used(body);
      await get().getAllUsedItem();
      return { success: true, data: response.data, message: response.metadata.msg };
    } catch (error) {
      const message = parsedError(error.response?.data?.err);
      return { success: false, error: message };
    }
  },

  getAllUsedItem: async (params = {}) => {
    set({ isFetching: true, fetchError: null });
    try {
      const response = await inventoryService.getAll(params);
      set({ usedItems: response.data, pagination: response.pagination, isFetching: false });
    } catch (error) {
      const message = parsedError(error.response.data?.err);
      set({ isFetching: false, fetchError: message });
    }
  },
}));
