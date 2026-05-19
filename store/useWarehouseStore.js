import { create } from "zustand";
import { warehouseService } from "@/service/warehouseService";
import parsedError from "@/lib/parseZodError";

export const useWarehouseStore = create((set) => ({
  warehouses: [],
  warehouseDetail: null,

  isFetching: false,
  fetchError: null,

  createWarehouse: async (body) => {
    try {
      const response = await warehouseService.create(body);
      const allWarehouses = await warehouseService.getAll();
      set({ warehouses: allWarehouses.data });
      return { success: true, data: response.data };
    } catch (error) {
      const message = parsedError(error.response?.err);
      return { success: false, error: message };
    }
  },

  updateWarehouse: async (id, body) => {
    try {
      const response = await warehouseService.update(id, body);
      const allWarehouses = await warehouseService.getAll();
      set({ warehouses: allWarehouses.data });
      return { success: true, data: response.data };
    } catch (error) {
      const message = parsedError(error.response?.err);
      return { success: false, error: message };
    }
  },

  getWarehouseDetail: async (id) => {
    set({ isFetching: true, fetchError: null, warehouseDetail: null });

    try {
      const response = await warehouseService.getDetail(id);
      set({ isFetching: false, warehouseDetail: response.data });
    } catch (error) {
      const message = parsedError(error.response?.err);
      set({ fetchError: message, isFetching: false });
    }
  },

  getAllWarehouse: async () => {
    set({ isFetching: true, fetchError: null });

    try {
      const response = await warehouseService.getAll();
      set({ warehouses: response.data, isFetching: false });
    } catch (error) {
      const message = parsedError(error.response?.err);
      set({ isFetching: false, fetchError: message });
    }
  },
}));
