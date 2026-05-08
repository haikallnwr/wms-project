import { create } from "zustand";
import { warehouseService } from "@/service/warehouseService";
import parsedError from "@/lib/parseZodError";

export const useWarehouseStore = create((set) => ({
  warehouses: [],
  warehouseDetail: null,

  createWarehouse: async (body) => {
    try {
      const response = await warehouseService.create(body);
      return { success: true, data: response.data };
    } catch (error) {
      const message = parsedError(error.response?.err);
      return { success: false, error: message };
    }
  },

  updateWarehouse: async (id, body) => {
    try {
      const response = await warehouseService.update(id, body);
      return { success: true, data: response.data };
    } catch (error) {
      const message = parsedError(error.response?.err);
      return { success: false, error: message };
    }
  },

  getDetailWarehouse: async (id) => {
    try {
      const response = await warehouseService.getDetail(id);
      set({ warehouseDetail: response.data });
      return { success: true, data: response.data };
    } catch (error) {
      const message = parsedError(error.response?.err);
      return { success: false, error: message };
    }
  },
}));
