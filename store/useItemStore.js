import { create } from "zustand";
import { itemService } from "@/service/itemService";
import parsedError from "@/lib/parseZodError";

export const useItemStore = create((set, get) => ({
  items: [],
  itemDetail: null,
  itemByWarehouse: [],
  pagination: null,

  isFetching: false,
  fetchError: null,

  createItem: async (body) => {
    try {
      const response = await itemService.create(body);
      await get().getAllItem();
      return { success: true, data: response.data, message: response.metadata.msg };
    } catch (error) {
      const message = parsedError(error.response.data?.err);
      return { success: false, error: message };
    }
  },

  updateItem: async (id, body) => {
    try {
      const response = await itemService.update(id, body);
      await get().getAllItem();
      return { success: true, data: response.data, message: response.metadata.msg };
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

  getAllItem: async ({ page = 1, perPage = 10, search = "", status = "" } = {}) => {
    set({ isFetching: true, fetchError: null });
    try {
      const response = await itemService.getAll({ page, perPage, search, status });
      set({ items: response.data, pagination: response.pagination, isFetching: false });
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
