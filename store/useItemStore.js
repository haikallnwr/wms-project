import { create } from "zustand";
import { itemService } from "@/service/itemService";
import parsedError from "@/lib/parseZodError";

export const useItemStore = create((set) => ({
  items: [],
  itemDetail: null,

  createItem: async (body) => {
    try {
      const response = await itemService.create(body);
      return { success: true, data: response.data };
    } catch (error) {
      const message = parsedError(error.response?.err);
      return { success: false, error: message };
    }
  },

  updateItem: async (id, body) => {
    try {
      const response = await itemService.update(id, body);
      return { success: true, data: response.data };
    } catch (error) {
      const message = parsedError(error.response?.err);
      return { success: false, error: message };
    }
  },
}));
