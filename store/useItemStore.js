import { create } from "zustand";
import { itemService } from "@/service/itemService";
import parsedError from "@/lib/parseZodError";

export const useItemStore = create((set) => ({
  items: [],
  itemDetail: null,
  itemByWarehouse: [],

  isFetching: false,
  fetchError: null,

  createItem: async (body) => {
    try {
      const response = await itemService.create(body);
      const allItems = await itemService.getAll();
      set({ items: allItems.data });
      return { success: true, data: response.data };
    } catch (error) {
      const message = parsedError(error.response.data?.err);
      return { success: false, error: message };
    }
  },

  updateItem: async (id, body) => {
    try {
      const response = await itemService.update(id, body);
      return { success: true, data: response.data };
    } catch (error) {
      const message = parsedError(error.response.data?.err);
      return { success: false, error: message };
    }
  },

  deactiveItem: async (id) => {
    try {
      const response = await itemService.deactivate(id);
      return { success: true, data: response.data, message: response.metadata.msg };
    } catch (error) {
      const message = parsedError(error.response.data?.err);
      return { success: false, error: message };
    }
  },

  getItemDetail: async (id) => {
    set({ isFetching: true, fetchError: null, itemDetail: null });

    try {
      const response = await itemService.getDetail(id);
      set({ isFetching: false, itemDetail: response.data });
    } catch (error) {
      const message = parsedError(error.response.data?.err);
      set({ fetchError: message, isFetching: false });
    }
  },

  getAllItem: async () => {
    set({ isFetching: true, fetchError: null });
    try {
      const response = await itemService.getAll();
      const activeItem = response.data.filter((item) => item.isActive === true);
      set({ items: activeItem, isFetching: false });
    } catch (error) {
      const message = parsedError(error.response.data?.err);
      set({ isFetching: false, fetchError: message });
    }
  },

  getItemByWarehouse: async (id) => {
    set({ isFetching: true, fetchError: null, itemByWarehouse: [] });

    try {
      const response = await itemService.getByWarehouse(id);
      set({ isFetching: false, itemByWarehouse: response.data, message: response.metadata.msg });
    } catch (error) {
      const message = parsedError(error.response.data?.err);
      set({ fetchError: message, isFetching: false });
    }
  },
}));
