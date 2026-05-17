import { create } from "zustand";
import { inventoryService } from "@/service/inventoryService";
import parsedError from "@/lib/parseZodError";

export const useInventoryStore = create((set) => ({
  usedItems: [],

  receiveItemDetail: null,
  fetchError: null,

  addUseItem: async (body) => {
    try {
      const response = await inventoryService.used(body);
      const allUsedItem = await inventoryService.getAll();
      set({ usedItems: allUsedItem.data });
      return { success: true, data: response.data, message: response.metadata.msg };
    } catch (error) {
      const message = parsedError(error.response.data?.err);
      return { success: false, error: message };
    }
  },

  getAllUsedItem: async () => {
    set({ isFetching: true, fetchError: null });
    try {
      const response = await inventoryService.getAll();
      set({ usedItems: response.data, isFetching: false });
    } catch (error) {
      const message = parsedError(error.response.data?.err);
      set({ isFetching: false, fetchError: message });
    }
  },
}));
